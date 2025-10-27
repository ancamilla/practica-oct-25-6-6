const jwt = require('jsonwebtoken');
const Brevo = require('@getbrevo/brevo'); 

const transactionalApi = new Brevo.TransactionalEmailsApi(); 
if (process.env.BREVO_API_KEY) {
  transactionalApi.setApiKey(
    Brevo.TransactionalEmailsApiApiKeys.apiKey,
    process.env.BREVO_API_KEY
  );
} else {
  console.warn('BREVO_API_KEY is not configured. Transactional emails will be skipped.');
}


const DEFAULT_SENDER_EMAIL = process.env.BREVO_SENDER_EMAIL;
const DEFAULT_SENDER_NAME = process.env.BREVO_SENDER_NAME || 'Creatimatch';
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || DEFAULT_SENDER_EMAIL || 'support@creatimatch.com';

const TEMPLATE_VARS = {
  adminInvitation: 'BREVO_TEMPLATE_ADMIN_INVITE',
  newApplicant: 'BREVO_TEMPLATE_NEW_APPLICANT',
  matchSelectedArtist: 'BREVO_TEMPLATE_MATCH_SELECTED_ARTIST',
  matchNotSelectedArtist: 'BREVO_TEMPLATE_MATCH_NOT_SELECTED_ARTIST',
  matchClient: 'BREVO_TEMPLATE_MATCH_CLIENT',
  artistCloseMatch: 'BREVO_TEMPLATE_ARTIST_CLOSE_MATCH',
  adminCloseMatch: 'BREVO_TEMPLATE_ADMIN_CLOSE_MATCH',
  newComment: 'BREVO_TEMPLATE_NEW_COMMENT',
  welcome: 'BREVO_TEMPLATE_WELCOME',
  artistPaid: 'BREVO_TEMPLATE_ARTIST_PAID'
};

const ensureSenderConfigured = () => {
  if (!DEFAULT_SENDER_EMAIL) {
    throw new Error('BREVO_SENDER_EMAIL must be configured to send transactional emails.');
  }

  return {
    email: DEFAULT_SENDER_EMAIL,
    name: DEFAULT_SENDER_NAME
  };
};

const buildRecipient = (email, name) => {
  const recipient = { email };
  if (name) {
    recipient.name = name;
  }
  return recipient;
};

const getTemplateId = (envVar) => {
  const raw = process.env[envVar];

  if (!raw) {
    throw new Error(`Missing Brevo template id for ${envVar}`);
  }

  const templateId = Number(raw);

  if (Number.isNaN(templateId)) {
    throw new Error(`Invalid Brevo template id for ${envVar}: ${raw}`);
  }

  return templateId;
};

const sendTransactionalEmail = async (payload) => {
  if (!process.env.BREVO_API_KEY) {
    console.warn('Skipping transactional email send because BREVO_API_KEY is not configured.');
    return;
  }

  await transactionalApi.sendTransacEmail(payload);
};

const sendMail = async (to, token, AdminName, email, role) => {
  const appUrl = process.env.APP_URL;
  const url = `${appUrl}/admin-invitation/${email}`;

  const message = {
    to: [buildRecipient(to, AdminName)],
    sender: ensureSenderConfigured(),
    templateId: getTemplateId(TEMPLATE_VARS.adminInvitation),
    params: {
      url,
      AdminName,
      supportMail: SUPPORT_EMAIL,
      role,
      token
    }
  };
  try {
    await sendTransactionalEmail(message);
  } catch (error) {
    console.error('Brevo error (admin invitation):', error.response?.body ?? error);
  }
};
const sendNewApplicantMail = async (ClientName, ClientEmail, ArtistName, requirementName) => {
  const appUrl = process.env.APP_URL;
  const url = `${appUrl}/own-requirements`;

  const message = {
    to: [buildRecipient(ClientEmail, ClientName)],
    sender: ensureSenderConfigured(),
    templateId: getTemplateId(TEMPLATE_VARS.newApplicant),
    params: {
      url,
      ClientName,
      ArtistName,
      RequirementName: requirementName,
      supportMail: SUPPORT_EMAIL
    }
  };
  try {
    await sendTransactionalEmail(message);
  } catch (error) {
    console.error('Brevo error (new applicant):', error.response?.body ?? error);
  }
};
const sendMatchResultsMail = async (
  selectedArtist,
  noSelectedArtist,
  client,
  RequirementName,
  matchId
) => {
  const appUrl = process.env.APP_URL;
  const sender = ensureSenderConfigured();
  const supportMail = SUPPORT_EMAIL;

  try {
    // Correo al artista seleccionado
     const templateArtistSelected = getTemplateId(TEMPLATE_VARS.matchSelectedArtist);
    const urlArtistSelected = `${appUrl}/artist/match-stages/${matchId}`;
    await sendTransactionalEmail({
      to: [buildRecipient(selectedArtist.ArtistEmail, selectedArtist.ArtistName)],
      sender,
      templateId: templateArtistSelected,
      params: {
        url: urlArtistSelected,
        ArtistName: selectedArtist.ArtistName,
        ClientName: client.clientName,
        RequirementName,
        supportMail
      }
    });

    // Correos a los artistas no seleccionados
    const urlArtistNoSelected = `${appUrl}/requirements-finder`;
    const templateArtistNoSelected = getTemplateId(TEMPLATE_VARS.matchNotSelectedArtist);
    

    // Correo al cliente
     await Promise.all(
      noSelectedArtist.map((artist) =>
        sendTransactionalEmail({
          to: [buildRecipient(artist.ArtistEmail, artist.ArtistName)],
          sender,
          templateId: templateArtistNoSelected,
          params: {
            url: urlArtistNoSelected,
            ArtistName: artist.ArtistName,
            ClientName: client.clientName,
            RequirementName,
            supportMail
          }
        })
      )
    );
    const templateClient = getTemplateId(TEMPLATE_VARS.matchClient);
    const urlClient = `${appUrl}/match-stages/${matchId}`;
    await sendTransactionalEmail({
      to: [buildRecipient(client.clientEmail, client.clientName)],
      sender,
      templateId: templateClient,
      params: {
        url: urlClient,
        ArtistName: selectedArtist.ArtistName,
        ClientName: client.clientName,
        RequirementName,
        supportMail
      }
    });

    console.log('Brevo: Correos enviados exitosamente.');
  } catch (error) {
    console.error('Brevo error (match results):', error.response?.body ?? error);
  }
};

const generateInvitationalToken = async (email, name, roleId) => {
  return new Promise((resolve, reject) => {
    const payload = { email, name, roleId };

    jwt.sign(payload, process.env.SECRET_JWT, { expiresIn: '10d' }, (err, token) => {
      if (err) {
        console.log(err);
        reject(new Error('El token no pudo ser creado'));
      }
      resolve(token);
    });
  });
};

const sendArtistCloseMatch = async (ArtistName, ArtistEmail, ClientName, RequirementName) => {
  const appUrl = process.env.APP_URL;
  const sender = ensureSenderConfigured();
  const supportMail = SUPPORT_EMAIL;

  try {
    await sendTransactionalEmail({
      to: [buildRecipient(ArtistEmail, ArtistName)],
      sender,
      templateId: getTemplateId(TEMPLATE_VARS.artistCloseMatch),
      params: {
        url: `${appUrl}/artist/my-matches`,
        ArtistName,
        ClientName,
        RequirementName,
        supportMail
      }
    });
  } catch (error) {
    console.error('Brevo error (artist close match):', error.response?.body ?? error);
  }
};

const sendAdminCloseMatch = async (adminInfo, ClientName, RequirementName) => {
  const appUrl = process.env.APP_URL;
  const sender = ensureSenderConfigured();
  const supportMail = SUPPORT_EMAIL;

  try {
    await Promise.all(
      adminInfo.map((admin) =>
        sendTransactionalEmail({
          to: [buildRecipient(admin.profiles.email, admin.profiles.name)],
          sender,
          templateId: getTemplateId(TEMPLATE_VARS.adminCloseMatch),
          params: {
            url: `${appUrl}/admin/matches`,
            AdminName: admin.profiles.name,
            ClientName,
            RequirementName,
            supportMail
          }
        })
      )
    );
  } catch (error) {
    console.error('Brevo error (admin close match):', error.response?.body ?? error);
  }
};

const sendNewCommentEmail = async (name, email, RequirementName, RequirementId) => {
  const appUrl = process.env.APP_URL;
  const sender = ensureSenderConfigured();
  const supportMail = SUPPORT_EMAIL;

  try {
    await sendTransactionalEmail({
      to: [buildRecipient(email, name)],
      sender,
      templateId: getTemplateId(TEMPLATE_VARS.newComment),
      params: {
        url: `${appUrl}/view-requirement/${RequirementId}`,
        name,
        RequirementName,
        supportMail
      }
    });
  } catch (error) {
    console.error('Brevo error (new comment):', error.response?.body ?? error);
  }
};

const sendWelcome = async (name, email) => {
  const appUrl = process.env.APP_URL;
  const sender = ensureSenderConfigured();
  const supportMail = SUPPORT_EMAIL;
  try {
    await sendTransactionalEmail({
      to: [buildRecipient(email, name)],
      sender,
      templateId: getTemplateId(TEMPLATE_VARS.welcome),
      params: {
        url: `${appUrl}`,
        name,
        supportMail
      }
    });
  } catch (error) {
    console.error('Brevo error (welcome):', error.response?.body ?? error);

    if (process.env.NODE_ENV !== 'production') {
      return;
    }

    throw new Error('Error al enviar correo de bienvenida');
  }
};

const sendArtistWasPaidEmail = async (ArtistName, ArtistEmail, RequirementName) => {
  const appUrl = process.env.APP_URL;
  const sender = ensureSenderConfigured();
  const supportMail = SUPPORT_EMAIL;

  try {
    await sendTransactionalEmail({
      to: [buildRecipient(ArtistEmail, ArtistName)],
      sender,
      templateId: getTemplateId(TEMPLATE_VARS.artistPaid),
      params: {
        url: `${appUrl}/artist/my-payments`,
        ArtistName,
        RequirementName,
        supportMail
      }
    });
  } catch (error) {
    console.error('Brevo error (artist paid):', error.response?.body ?? error);
  }
};

module.exports = {
  sendWelcome,
  sendArtistWasPaidEmail,
  sendNewCommentEmail,
  sendAdminCloseMatch,
  sendArtistCloseMatch,
  sendMatchResultsMail,
  sendMail,
  generateInvitationalToken,
  sendNewApplicantMail
};

