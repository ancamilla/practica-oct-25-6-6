import React, { useEffect, useRef, useState } from 'react';
import FooterPageComponent from '../../components/landing/FooterPageComponent.jsx';
import UserInfoNavbarComponent from '../../components/Navbar/UserInfoNavbarComponent.jsx';
import { useUser } from '../../context/userContext.jsx';
import { useNavigate } from 'react-router-dom';
import { verifyUserLogin } from '../../services/AuthServices.js';

const TermsAndConditions = () => {
  const { user } = useUser();

  const [isAuthState, setIsAuthState] = useState({ isAuth: false, roleId: null });
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    setIsAuthState(verifyUserLogin());

    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogin = () => {
    navigate('/login');
  };

  const navigate = useNavigate();

  const handleRegister = () => {
    navigate('/register');
  };
  return (
    <div className="w-screen overflow-x-hidden">
      <div className="flex justify-between w-full mx-auto bg-magenta px-[10rem] py-4">
        <img
          className="h-[3rem] 2xl:h-[4rem] relative z-50"
          src={'/assets/images/landing/logo-white.png'}
          alt="user photo"
        />

        {isAuthState.isAuth ? (
          <UserInfoNavbarComponent
            user={user}
            isAuthState={isAuthState}
            buttonRef={buttonRef}
            menuRef={menuRef}
            light={true}
            type={user.roleId == 1 ? 'admin' : user.roleId == 2 ? 'client' : 'artist'}
          />
        ) : (
          <div className="relative z-50">
            <div className="flex gap-2">
              <button
                onClick={handleLogin}
                className="bg-magenta xl:text-md text-sm border py-2 px-4 border-white text-white rounded"
              >
                Ingresa
              </button>
              <button
                onClick={handleRegister}
                className="hidden md:block bg-[#FFC24D] xl:text-md text-sm border py-2 px-4 border-[#FFC24D]  text-magenta rounded"
              >
                Regístrate
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="max-w-6xl mx-auto py-12">
        <p style={{ textAlign: 'center' }}>
          <strong>Contrato de Términos y Condiciones para los</strong>
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>consumidores de los servicios de CREATIMATCH</strong>
        </p>
        <p style={{ textAlign: 'center' }}>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>
            <em>Última actualización: 10 de febrero de 2025</em>
          </strong>
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>
            <br />
          </strong>
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>TÉRMINOS Y CONDICIONES</strong>
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'justify' }}>
          El presente documento, contiene una serie de términos y condiciones ( en adelante,
          “Términos y Condiciones”) aplicables a los Usuarios (conforme se define más abajo),y
          regulan el uso y/o acceso que usted haga en Chile de la plataforma virtual CREATIMATCH,
          compuesta por una página web y una aplicación para dispositivos móviles (en adelante, la
          “Plataforma”), puestos a disposición por CREATIMATCH SPA sociedad por acciones creada bajo
          las leyes de la República de Chile, con domicilio legal en Calle Colón 352 oficina 318, La
          Serena ( en adelante, “CREATIMATCH”).&nbsp;
        </p>
        <p style={{ textAlign: 'justify' }}>
          La utilización de este Sitio Web y sus servicios implica la plena aceptación de las
          disposiciones incluidas en estos Términos de Uso conforme a la versión publicada por
          CREATIMATCH en el momento en que el Usuario acceda al Sitio Web. La utilización de ciertos
          servicios ofrecidos a los Usuarios a través del Sitio Web puede encontrarse sometida a
          condiciones particulares propias que, según los casos, sustituyen, completan y/o modifican
          los presentes Términos de Uso.
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            Por lo tanto, con anterioridad a la utilización de dichos servicios, el Usuario también
            ha de leer atentamente y aceptar asimismo las correspondientes condiciones particulares,
            en su caso.
          </strong>
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>PRIMERO: DEFINICIONES E INFORMACIÓN GENERAL</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          1. "Plataforma", hace referencia a la aplicación “CREATIMATCH,” disponible para las
          tecnologías móviles y/ o a la página web “CREATIMATCH,”.
        </p>
        <p>
          2. "Nosotros", y " CREATIMATCH ", siempre que se haga referencia a los vocablos, se está
          haciendo referencia directa a la sociedad CREATIMATCH, con domicilio en Calle Colón 352
          oficina 318, La Serena y sus sociedades vinculadas (en caso de que hubiera).
        </p>
        <p>
          3. "Servicio" hace referencia al servicio de intermediación solicitado por el Usuario a
          través del Portal.
        </p>
        <p>
          4. “Cookies”: Cadenas de texto enviadas virtualmente que son almacenadas por el uso de la
          Plataforma por el Operador, para la consulta de las actividades y preferencias de los
          usuarios.
        </p>
        <p>
          5. “Datos Personales”: Es toda información que permite identificar o hacer identificable a
          una persona física.
        </p>
        <p>
          6. “Mayor de edad”: Persona física mayor de dieciocho años. Los servicios no están
          dirigidos a personas menores de 18 años, y usted garantiza que, al utilizar esta página y
          cualquiera de los servicios, es mayor de 18 años o tiene la edad legal apropiada del país
          en el que reside.
        </p>
        <p>
          7. “Mensajes de Datos”: La información generada, enviada, recibida, almacenada o
          comunicada por medios electrónicos, ópticos o similares, como pudieran ser, entre otros,
          el Intercambio Electrónico de Datos (EDI), Internet, el correo electrónico, el telegrama,
          el télex o el telefax.
        </p>
        <p>
          8. “Publicidad”: Es toda forma de comunicación realizada por el Operador, con el fin de
          brindar información sobre productos, actividades comerciales y comunicar estrategias o
          campañas publicitarias o de mercadeo, propias o de terceros; realizada como mecanismo de
          referencia y no como oferta pública.
        </p>
        <p>
          <strong>
            En caso de utilizarse alguna de estas palabras definidas en plural, tendrán el mismo
            significado que el indicado en el presente.
          </strong>
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>INFORMACIÓN GENERAL</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          <strong>CREATIMATCH</strong> es una plataforma web diseñada para conectar a artistas con
          clientes, facilitando la creación y promoción de proyectos artísticos. Nuestra misión es
          democratizar el acceso a servicios creativos, ofreciendo soluciones personalizadas tanto
          para artistas emergentes como para aquellos con más experiencia, abriendo oportunidades en
          un mercado cada vez más dinámico y diverso.
        </p>
        <p>
          A través de <strong>CREATIMATCH</strong>, los artistas pueden acceder a una red creciente
          de clientes que buscan servicios creativos en diversas disciplinas, mientras que los
          clientes pueden encontrar talento especializado para satisfacer sus necesidades
          artísticas. Además, CreatiMatch actúa como un intermediario entre ambos, permitiendo que
          los artistas y clientes se conecten de manera eficiente, con el propósito de facilitarla
          gestión y el intercambio de servicios.
        </p>
        <p>
          Es importante destacar que <strong>CREATIMATCH</strong> no interviene en las negociaciones
          ni en la ejecución de los trabajos entre artistas y clientes, por lo que no se
          responsabiliza de los acuerdos alcanzados ni de los resultados obtenidos de los proyectos
          realizados. Los usuarios aceptan que cualquier desavenencia o incumplimiento relacionado
          con los trabajos encargados, o cualquier otra controversia, será responsabilidad exclusiva
          de las partes involucradas (el artista y el cliente), liberando a CREATIMATCH de cualquier
          conflicto que surja entre ellos.
        </p>
        <p>
          Al registrarse y utilizar la plataforma, los usuarios aceptan expresamente estos Términos
          y Condiciones, con el compromiso de cumplir con las políticas y normativas de
          <strong>&nbsp;CREATIMATCH</strong>, garantizando una experiencia segura y positiva para
          todos.
        </p>
        <p>
          Con su registro y utilización del Portal, los Usuarios están manifestando su aceptación,
          expresa e inequívoca de los Términos y Condiciones.
        </p>
        <p>
          <strong>
            SE DEBEN ACEPTAR ESTOS TÉRMINOS Y CONDICIONES GENERALES Y/O CUALQUIERA DE LAS DEMÁS
            POLÍTICAS, TÉRMINOS Y CONDICIONES PARTICULARES Y PRINCIPIOS QUE RIGEN EN “CREATIMATCH”
            PARA EL USO DE LA APLICACIÓN Y/O LOS SERVICIOS.
          </strong>
        </p>
        <p>
          Si los Usuarios tienen dudas respecto a estos Términos y Condiciones pueden comunicarse
          con el equipo de Atención al Cliente a través de la página web
          <a data-fr-linked="true" href="//www.creatimatch.cl">
            &nbsp;www.creatimatch.cl
          </a>
        </p>
        <p style={{ textAlign: 'center' }}>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>SEGUNDO: OBLIGACIÓN DE ACEPTACIÓN DE LOS TÉRMINOS Y CONDICIONES</strong>
        </p>
        <p>
          2.1 Ninguna persona podrá utilizar la Plataforma como Usuario sin haber aceptado
          previamente estos Términos y Condiciones, sin haber aceptado la Política de Privacidad de{' '}
          <strong>CREATIMATCH</strong>, ni sin haberse registrado como Usuario de acuerdo con lo
          dispuesto en la Sección Tercera.
        </p>
        <p>
          2.2 El registro en la Plataforma implica de manera expresa que usted conoce y acepta estos
          Términos y Condiciones. Asimismo, el simple uso de la Plataforma como Usuario registrado
          implica la aceptación de la última versión de estos Términos y Condiciones.
        </p>
        <p>2.3 Al aceptar estos Términos y Condiciones, usted garantiza que:</p>
        <p>● Ha cumplido 18 años de edad.</p>
        <p>
          ● Accederá y utilizará la Plataforma de forma voluntaria y exclusivamente para los fines
          permitidos por <strong>CREATIMATCH.</strong>
        </p>
        <p>
          ● No ha sido condenado por un delito grave o una condena penal similar en el país en el
          que reside.
        </p>
        <p>
          ● La información que proporciona es precisa, veraz y actualizada, y se compromete a
          mantenerla de tal forma, notificando cualquier cambio que la haga inexacta, engañosa o
          falsa.
        </p>
        <p>
          ● Tiene el derecho, la autoridad y la capacidad legal para aceptar y quedar obligado por
          estos Términos y Condiciones.
        </p>
        <p>
          ● No utilizará la Plataforma ni los Servicios de <strong>CREATIMATCH&nbsp;</strong>para
          infringir los derechos de propiedad intelectual de terceros, ya sea en Chile o en
          cualquier parte del mundo.
        </p>
        <p>
          Adicionalmente, garantiza y declara que no utilizará la Plataforma ni los Servicios para:
        </p>
        <p>
          ● Violar o tener el potencial de violar cualquier ley, reglamento o norma local, nacional,
          internacional o extranjera.
        </p>
        <p>
          ● Acechar, acosar o dañar a otro individuo, o recopilar, utilizar o almacenar datos
          personales de otros usuarios sin su consentimiento, mediante el uso de scripts, bots,
          rastreadores web o scraping.
        </p>
        <p>
          ● Hacerse pasar por cualquier persona o entidad, o falsear su afiliación o relación con
          cualquier otra persona o entidad.
        </p>
        <p>
          ● Interferir o intentar interferir en el funcionamiento de las redes conectadas a los
          Servicios, como enviar virus, sobrecargar los sistemas, inundar, enviar correos
          electrónicos no solicitados o intentar denegar el acceso.
        </p>
        <p>
          ● Utilizar minería de datos, robots o métodos similares de recopilación o extracción de
          datos en relación con la Plataforma.
        </p>
        <p>
          ● Obtener acceso no autorizado a la Plataforma, Servicios o cualquier sistema conectado a
          la red de <strong>CREATIMATCH.</strong>
        </p>
        <p>
          ● Realizar actividades que puedan dañar la reputación de CREATIMATCH, sus Usuarios o
          cualquier tercero.
        </p>
        <p>
          <br />
        </p>
        <p>
          2.4 Si usted no acepta estos Términos y Condiciones, no podrá acceder a la Plataforma ni
          solicitar los Servicios de <strong>CREATIMATCH.</strong>
        </p>
        <p>
          2.5 En caso de que usted, como Usuario, infrinja de algún modo los Términos y Condiciones
          establecidos, CREATIMATCH se reserva el derecho de suspender inmediatamente su acceso a la
          Plataforma, modificar estos Términos y Condiciones, o denegarle el acceso a la Plataforma
          de manera definitiva.
        </p>
        <p>
          2.6 En caso de que se produzca alguna infracción, los Usuarios, al haber aceptado
          previamente los Términos y Condiciones, no tendrán derecho a reclamo alguno.
        </p>
        <p>
          2.7 <strong>CREATIMATCH</strong> se reserva el derecho a negarse a prestar el servicio,
          cerrar cuentas, eliminar o editar contenido a su entera discreción, sin necesidad de
          justificación adicional.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>TERCERO: EL REGISTRO</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          3.1 Para poder acceder a los servicios que ofrece <strong>“CREATIMATCH”</strong>, es
          necesario que los usuarios, descarguen la aplicación “creatimatch”, disponible en{' '}
          <a data-fr-linked="true" href="//www.creatimatch.cl">
            www.creatimatch.cl
          </a>
        </p>
        <p>
          3.2 Una vez descargada la aplicación, usted deberá registrarse como usuario, completando
          el registro con datos personales tales como nombre completo, dirección de correo
          electrónico, domicilio particular, número de teléfono, los cuales son necesarios para el
          uso de la Plataforma (los “Datos Personales”).
        </p>
        <p>
          3.3. El Usuario/Consumidor podrá proporcionar datos adicionales para completar su perfil
          en la Plataforma. El Usuario asume el compromiso de indicar en el Registro sus Datos
          Personales de manera exacta, precisa y verdadera, así como también la obligación de
          actualizar sus Datos Personales cada vez que ocurra una modificación de los mismos.
        </p>
        <p>
          3.4 Una vez completado el Registro, <strong>“CREATIMATCH”</strong> otorgará al
          Usuario/Consumidor una cuenta personal para acceder a la Plataforma con la contraseña que
          dicho Consumidor elija (la “Cuenta”).
        </p>
        <p>3.5 El Usuario/Consumidor accederá a su Cuenta mediante Gmail o X.</p>
        <p>
          3.6 La Cuenta es personal, única e intransferible, y está expresamente prohibido que un
          mismo Usuario/Consumidor se registre más de una vez o posea más de una Cuenta. Asimismo,
          queda prohibido para el Usuario/Consumidor prestar o arrendar su cuenta a terceros para
          cualquier fin. Si <strong>“CREATIMATCH”</strong> detecta o razonablemente considera que
          distintas Cuentas contienen datos que hacen presumir que se trate de una misma persona con
          más de una cuenta, podrá cancelar, suspender o inhabilitar todas las Cuentas relacionadas
          sin previo aviso, y sin que ello implique derecho a reclamo a alguno por parte de los
          titulares de dichas Cuentas.
        </p>
        <p>
          3.7 El Usuario/Consumidor será el único responsable por el cuidado y buen uso de su
          Cuenta, así como de mantener sus claves de acceso protegidas.
        </p>
        <p>
          3.8 Los Datos Personales introducidos por el usuario en el Registro deberán ser exactos,
          actuales y veraces en todo momento. <strong>“CREATIMATCH”</strong> se reserva el derecho a
          solicitar, en cualquier momento, algún comprobante y/o dato adicional a efectos de
          corroborar los Datos Personales indicados en el Registro y de suspender, temporal y/o
          definitivamente, a aquel Consumidor cuyos datos no coincidan con los registrados en la
          cuenta de dicho Usuario/Consumidor.
        </p>
        <p>
          3.9 No obstante el punto 3.8, anterior, <strong>“CREATIMATCH”</strong> no se
          responsabiliza por la certeza de los datos consignados en el Registro, toda vez que los
          mismos son suministrados por el Usuario/Consumidor y son de su única y exclusiva
          responsabilidad. En este sentido el Consumidor garantiza y responde, en cualquier caso, de
          la veracidad, exactitud, vigencia y autenticidad de sus Datos Personales.
        </p>
        <p>
          3.10. Los Datos Personales que el Consumidor proporcione se integrarán en una base de
          datos personales de la que es responsable <strong>“CREATIMATCH”</strong>, teniendo sobre
          ellos el Usuario/Consumidor en todo momento los derechos consagrados en la Ley No 21.719
          que regula la protección y el tratamiento de los datos personales y crea la agencia de
          protección de datos personales.
        </p>
        <p>
          3.11 Se deja constancia que los datos que sean proporcionados por el Usuario/Consumidor
          podrán ser entregados a la autoridad correspondiente en virtud de una resolución judicial
          o por expreso mandato de la entidad fiscalizadora correspondiente.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>CUARTO: EL SERVICIO</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          4.1 El Servicio está dirigido exclusivamente a los Usuarios registrados de{' '}
          <strong>CREATIMATCH</strong>, con el objetivo de facilitar y optimizar la conexión entre
          artistas, compradores de arte y otros profesionales relacionados con el mundo del arte. A
          través de nuestra plataforma, los Usuarios pueden descubrir, crear y compartir obras de
          arte, así como realizar conexiones relevantes en la industria.
        </p>
        <p>
          4.2 A través de la Plataforma CREATIMATCH, que incluye tanto una aplicación web como
          móvil, ofrecemos a los Usuarios la oportunidad de crear perfiles personalizados, mostrar
          sus obras, interactuar con otros miembros y realizar transacciones relacionadas con el
          arte. La plataforma actúa como un espacio donde los artistas pueden mostrar su trabajo y
          los compradores pueden encontrar y adquirir arte de acuerdo con sus preferencias y
          necesidades.
        </p>
        <p>
          4.3 CREATIMATCH ofrece diversos módulos y funcionalidades, entre los cuales destacan los
          siguientes:
        </p>
        <p>
          <u>Perfil de Artista o Comprador:</u> Los artistas pueden crear un perfil donde exhiban su
          portafolio, estilo y detalles de sus obras, mientras que los compradores pueden configurar
          sus preferencias para recibir recomendaciones personalizadas de artistas. Los perfiles
          incluyen información sobre estilos pictóricos, intereses, necesidades artísticas y medios
          de contacto.
        </p>
        <p>
          <u>Match de Arte:</u> Inspirado en el formato de aplicaciones de citas, este módulo
          permite a compradores de arte y artistas "hacer match". Los compradores pueden subir sus
          requerimientos artísticos para ser visualizados por diferentes artistas, quienes, a su
          vez, pueden revisar la lista de solicitudes y hacer match con aquellas que les interesen.
          Una vez hecho el match, ambas partes pueden iniciar una conversación para acordar tiempos
          y fechas de trabajo.
        </p>
        <p>
          <u>Filtros Personalizados de Búsqueda</u>: Los compradores pueden utilizar filtros
          avanzados para encontrar obras de arte que se ajusten a sus intereses, ya sea por estilo,
          técnica, autor o ubicación geográfica, facilitando así el descubrimiento de arte
          relevante.
        </p>
        <p>
          4.4 Cualquier modificación o incorporación de nuevos módulos y funcionalidades en el
          Servicio será debidamente informada al Usuario a través de la Plataforma{' '}
          <strong>CREATIMATCH</strong>, mediante el número de teléfono de contacto y/o la dirección
          de correo electrónico proporcionados durante el Registro.
        </p>
        <p>
          4.5 <strong>CREATIMATCH</strong> se reserva el derecho de integrar herramientas y
          servicios de terceros para mejorar la experiencia de los usuarios, siempre garantizando el
          cumplimiento de los términos y condiciones aplicables. Al utilizar nuestros servicios, el
          Usuario acepta las condiciones de uso correspondientes de dichos terceros, que pueden
          incluir plataformas de pago, proveedores de infraestructura y otras tecnologías necesarias
          para el funcionamiento de CREATIMATCH.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>QUINTO: USO DE LA PLATAFORMA</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          5.1 El Usuario/ Consumidor es el encargado del costo de la conexión a través de la red de
          telecomunicaciones suministrada por el proveedor de acceso contratado (ISP).
        </p>
        <p>
          5.2 El Usuario/Consumidor se compromete a hacer un uso adecuado y lícito de la Plataforma
          de conformidad con la legislación vigente, los presentes Términos y Condiciones, la moral
          y buenas costumbres y las normas de orden público.
        </p>
        <p>
          5.3 El Usuario/Consumidor únicamente podrá acceder a la Plataforma a través de los medios
          autorizados, previa aceptación de estos Términos y Condiciones y la aprobación exitosa del
          proceso de registro de la Sección Tercera.
        </p>
        <p>
          5.4 El Usuario/Consumidor es el único y exclusivo responsable por: (a) la veracidad y
          completitud de los Datos Personales ingresados en el Registro; y, (b) el uso de su Cuenta.
        </p>
        <p>
          5.5 Al acceder y utilizar la Plataforma y durante la prestación de los Servicios, el
          Usuario/Consumidor acuerda y se obliga a:
        </p>
        <p>(a) Utilizar la Plataforma para su uso personal</p>
        <p>
          (b) No tratar de dañar ni causar perjuicios al Servicio o a la Plataforma de ningún modo,
          ni acceder a recursos restringidos en la Plataforma.
        </p>
        <p>
          (c) Guardar, de forma segura y confidencial, la contraseña de su Cuenta y cualquier
          identificación facilitada para permitirle el acceso y uso de la Plataforma desde la misma.
        </p>
        <p>
          (d) No acceder y/o usar la Plataforma con un dispositivo incompatible o no autorizado por{' '}
          <strong>“CREATIMATCH”</strong> y por las autoridades correspondientes.
        </p>
        <p>
          (e) No intentar acceder, utilizar y/o manipular los datos de “<strong>CREATIMATCH</strong>
          ” y/u otros Usuarios/Consumidores.
        </p>
        <p>
          (f) No introducir ni difundir virus informáticos o cualesquiera otros sistemas físicos o
          lógicos que sean susceptibles de provocar daños en la Plataforma.
        </p>
        <p>
          (g) No autorizar a terceros a usar su Cuenta, haciéndose completamente responsable por los
          actos que cualquier otra persona realice a su nombre y/o a través de su Cuenta, con o sin
          su consentimiento, librando de toda responsabilidad al respecto a{' '}
          <strong>“CREATIMATCH”.</strong>
        </p>
        <p>(h) No ceder ni transferir de otro modo su Cuenta a ninguna otra persona o entidad.</p>
        <p>
          (i) No solicitar el Servicio con fines ilícitos, contrarios a lo establecido en los
          presentes Términos y Condiciones, a la buena fe y/o al orden público, lesivos de los
          derechos e intereses de terceros incluyendo, sin limitación, el transporte de material
          ilegal o con fines fraudulentos.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>SEXTO: MEDIOS Y CONDICIONES DE PAGO</strong>
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>SOBRE LOS PAGOS</p>
        <p>
          <br />
        </p>
        <p>
          Toda transacción se realizará a través de la plataforma paga en Línea, la cual es una
          empresa dedicada a la prestación de servicios de recaudación mediante soluciones digitales
          que permiten a sus clientes realizar transacciones de manera fácil, rápida y segura.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>SEPTIMO: DURACIÓN DEL ACUERDO</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          7.1. La duración de este acuerdo, comenzarán a entrar en rigor a partir del momento
          COMPLETAR TU PERFIL DE CLIENTE O PERFIL ARTISTA en que acceda por primera vez a la página
          web o utilice nuestros servicios y será vigente hasta que cancele su cuenta.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>OCTAVO: RESPONSABILIDADES</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          8.1 Se deja expresa constancia que <strong>CREATIMATCH</strong> actúa únicamente como un
          intermediario tecnológico al poner a disposición de los Usuarios una Plataforma que
          facilita la conexión entre artistas y compradores de arte. <strong>CREATIMATCH</strong> no
          interviene directamente en las transacciones ni en las comunicaciones entre los Usuarios.
          Asimismo, proporciona las herramientas necesarias para que los artistas puedan mostrar su
          trabajo y los compradores puedan encontrar obras de arte que se ajusten a sus intereses,
          sin ser responsable de las negociaciones, acuerdos o transacciones que puedan surgir de
          estas interacciones.
        </p>
        <p>
          8.2 <strong>CREATIMATCH</strong> no será en ningún caso responsable de los daños o
          perjuicios de cualquier naturaleza que puedan derivarse de la presencia de virus, fallos
          técnicos, o cualquier otro factor que afecte los sistemas físicos o lógicos del Usuario,
          incluyendo problemas de acceso o interferencias en el funcionamiento de la Plataforma que
          puedan surgir debido a causas ajenas al control de <strong>CREATIMATCH.</strong>
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>NOVENO: EXCLUSIÓN DE GARANTIAS Y DE RESPONSABILIDAD</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          Los servicios de <strong>CREATIMATCH</strong>, su plataforma y aplicaciones, se
          proporcionan tal como están y han sido desarrollados. En este sentido, el riesgo en cuanto
          a la calidad y rendimiento de la Plataforma y de los servicios recae en el Usuario.
        </p>
        <p>
          <strong>CREATIMATCH</strong> renuncia expresamente a todas las garantías de cualquier tipo
          (ya sean expresas, implícitas o legales) con respecto a la Plataforma o cualquiera de
          nuestros servicios, incluyendo, pero no limitándose a, cualquier garantía implícita o
          legal de comerciabilidad, idoneidad para un uso o propósito particular, título y no
          violación de los derechos de propiedad intelectual.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>DÉCIMO: DERECHOS DE PROPIEDAD INTELECTUAL E INDUSTRIAL</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          10.1 El Usuario/Consumidor reconoce y acepta que todos los derechos de propiedad
          intelectual e industrial sobre los contenidos y/o cualesquiera otros elementos insertados
          en la Plataforma (incluyendo, sin limitación, marcas, logotipos, nombres comerciales,
          textos, imágenes, gráficos, diseños, sonidos, bases de datos, software, diagramas de
          flujo, presentación, audio y vídeo), pertenecen y son propiedad exclusiva de{' '}
          <strong>CREATIMATCH</strong>, no implicando el acceso a la Plataforma y/o aceptación de
          los presentes Términos y Condiciones, cesión de derecho alguno a favor del
          Usuario/Consumidor.
        </p>
        <p>
          10.2 <strong>CREATIMATCH</strong> autoriza al Usuario/Consumidor a utilizar, visualizar,
          imprimir, descargar y almacenar los contenidos y/o los elementos insertados en la
          Plataforma exclusivamente para su uso personal, privado y no lucrativo, y siempre dentro
          del contexto de la interacción de búsqueda de arte y artistas.
        </p>
        <p>
          10.3 El Usuario/Consumidor se obliga a no realizar sobre la Plataforma acto alguno de
          descompilación, ingeniería inversa, modificación, divulgación, suministro, o cualquier
          otro tipo de alteración que afecte el funcionamiento o la seguridad de la Plataforma.
        </p>
        <p>
          10.4 Cualquier otro uso y/o explotación de contenidos y/u otros elementos insertados en la
          Plataforma distinto de los aquí expresamente previstos, estará sujeto a la autorización
          previa y por escrito de <strong>CREATIMATCH</strong>.
        </p>
        <p>
          10.5 El contenido de la Plataforma, incluyendo, pero sin limitarse a los textos, gráficos,
          imágenes, logotipos, íconos, software y cualquier otro material (el “Material”), está
          protegido bajo las leyes aplicables de propiedad industrial y propiedad intelectual. Todo
          el Material es propiedad de <strong>CREATIMATCH</strong> o de sus proveedores. Queda
          prohibido modificar, copiar, reutilizar, extraer, explotar, reproducir, comunicar al
          público, hacer segundas o posteriores publicaciones, cargar o descargar archivos, enviar
          por correo, transmitir, usar, tratar o distribuir de cualquier forma la totalidad o parte
          de los contenidos incluidos en la Plataforma. El uso no autorizado del Material puede
          constituir una violación de las leyes sobre derechos de autor, leyes de propiedad
          industrial u otras leyes. Ningún Usuario podrá vender o modificar el Material de manera
          alguna, ni ejecutar o anunciar públicamente el Material, ni distribuirlo para fines
          comerciales. Tampoco se permitirá copiar o adaptar el código HTML de{' '}
          <strong>CREATIMATCH</strong> para generar su página web o plataforma, ya que el mismo está
          protegido por los derechos de autor. Todo uso no autorizado se presumirá como indebido y
          podrá ser sancionado por la ley.
        </p>
        <p>
          10.6 Las marcas, logotipos e imágenes comerciales de <strong>CREATIMATCH</strong> no
          podrán ser utilizadas en relación con cualquier producto o servicio que no sea de{' '}
          <strong>CREATIMATCH</strong>, de ninguna manera que pueda causar confusión entre los
          Usuarios o que desacredite o desestime la marca <strong>CREATIMATCH</strong>.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>DÉCIMO PRIMERO: PROTECCIÓN DE DATOS</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          11.1 Los Datos Personales que el Usuario/Consumidor proporcione en su Registro se
          integrarán en una base de datos personales de la cual es responsable “
          <strong>CREATIMATCH</strong>”, y que se administrará de acuerdo con las normas
          establecidas en la Ley No 21.719 sobre Protección de la Vida Privada.
        </p>
        <p>
          11.2 El Usuario/Consumidor autoriza expresamente a “<strong>CREATIMATCH</strong>” para que
          almacene, guarde y procese sus Datos Personales o los transfiera o transmita a servidores
          ubicados en la República de Chile o en el extranjero, de conformidad a la ley No 21.719 y
          a la Política de Privacidad de Datos de “<strong>CREATIMATCH</strong>”.
        </p>
        <p>
          11.3 En cualquier momento el Usuario/Consumidor podrá solicitar la eliminación de su
          Registro y de sus Datos Personales de conformidad a la Ley No 21.719, mediante una
          comunicación al correo electrónico a{' '}
          <a data-fr-linked="true" href="mailto:CREATIMATCH@GMAIL.COM">
            CREATIMATCH@GMAIL.COM
          </a>
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>DÉCIMO SEGUNDO: NOTIFICACIONES</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          12.1 “<strong>CREATIMATCH</strong>” podrá realizar notificaciones al Usuario/Consumidor a
          través de una notificación general en la Plataforma, a través de un mensaje de texto, o a
          la dirección de correo electrónico indicada por el Consumidor en su Cuenta.
        </p>
        <p>
          12.2 El Usuario/Consumidor podrá notificar a “<strong>CREATIMATCH</strong>” mediante el
          envío de un correo electrónico a la dirección{' '}
          <a data-fr-linked="true" href="mailto:CREATIMATCH@GMAIL.COM">
            CREATIMATCH@GMAIL.COM
          </a>
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>DÉCIMO TERCERO: CESIÓN</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          13.1 El Usuario/Consumidor no podrá ceder sus derechos ni las obligaciones establecidas en
          estos Términos y Condiciones sin el previo consentimiento escrito de{' '}
          <strong>“CREATIMATCH”.</strong>
        </p>
        <p>
          13.2 “<strong>CREATIMATCH</strong>” podrá ceder, sin necesidad de consentimiento previo
          del Usuario/Consumidor, los derechos y obligaciones emanados de estos Términos y
          Condiciones a cualquier entidad comprendida dentro de su grupo de sociedades, su matriz y
          personas relacionadas en todo el mundo, así como a cualquier persona o entidad que le
          suceda en el ejercicio de su negocio por cualquier título, siempre que dicha cesión no
          perjudique los derechos del Usuario/Consumidor conforme a la normativa vigente.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>DÉCIMO CUARTO: LEY APLICABLE Y COMPETENCIA</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          14.1 Los presentes Términos y Condiciones, así como la relación entre{' '}
          <strong>“CREATIMATCH”</strong> y el Usuario/Consumidor, se regirán e interpretarán con
          arreglo a la legislación vigente en la República de Chile.
        </p>
        <p>
          14.2 Para todos los efectos legales, el Usuario/Consumidor y{' '}
          <strong>“CREATIMATCH”&nbsp;</strong>fijan su domicilio en la comuna y ciudad de Santiago
          de Chile, y prorrogan competencia a sus tribunales ordinarios de justicia.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>DÉCIMO QUINTO: PUBLICIDAD</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          15.1 “<strong>CREATIMATCH</strong>” con un servicio de publicidad por medio del cual ésta
          se hace llegar a los Usuarios a través de banderas (banners), correos electrónicos y/u
          otros medios. Los enlaces o vínculos que dirigen a otros sitios web de propiedad de
          terceras personas se suministran para su conveniencia únicamente y “
          <strong>CREATIMATCH</strong>” no respalda, recomienda o asume responsabilidad alguna sobre
          el contenido de estos.
        </p>
        <p>
          15.2 El Usuario puede solicitar no recibir más correos electrónicos u otras notificaciones
          relativas a publicidad mediante la configuración del perfil de su cuenta.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>DÉCIMO SEXTO: REGLAS GENERALES</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          16.1 Los Usuarios no pueden usar el Portal con el fin de transmitir, distribuir, almacenar
          o destruir material (i) en violación de cualquier ley aplicable o regulación, (ii) de
          manera que se infrinjan las leyes sobre derechos de autor, propiedad industrial, secretos
          comerciales o cualquier otro derecho de propiedad intelectual de terceros o de manera que
          viole la privacidad, publicidad u otros derechos personales de terceros, o (iii) en forma
          que sea difamatoria, obscena, amenazante o abusiva. Esto sin perjuicio de normas
          particulares sobre la materia que sean imperativas en cada uno de losordenamientos
          jurídicos correspondientes a los territorios en los cuales “CREATIMATCH” prestará su
          servicio.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>DÉCIMO SEPTIMO: DENUNCIA</strong>
        </p>
        <p style={{ textAlign: 'center' }}>
          <br />
        </p>
        <p>
          17.1. En el caso de que cualquier Usuario o tercero considere que existen hechos o
          circunstancias que revelen el carácter ilícito de cualquier contenido en el Sitio Web o de
          su utilización, deberá ponerse en contacto con <strong>CREATIMATCH</strong> a través de{' '}
          <a data-fr-linked="true" href="mailto:CREATIMATCH@GMAIL.COM">
            CREATIMATCH@GMAIL.COM
          </a>{' '}
          o bien a través de los datos de contacto indicados en el Sitio Web y en los presentes
          Términos de Uso, indicando siempre (i) los datos personales del reclamante (nombre,
          dirección , número de teléfono y dirección de correo electrónico) y (ii) la supuesta
          actividad ilícita llevada a cabo en el Sitio Web y su motivación que revelen dicho
          carácter ilícito.
        </p>
        <p>
          <br />
        </p>
        <p style={{ textAlign: 'center' }}>
          <strong>POLÍTICAS, MODIFICACIÓN Y DIVISIBILIDAD DEL SITIO WEB</strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          Favor de revisar nuestras otras políticas publicadas en el Sitio Web. Estas políticas
          también regirán su visita a “CREATIMATCH”. Nos reservamos el derecho a hacer cambios a
          nuestro Portal, políticas y a estos Términos y Condiciones en cualquier momento. En caso
          de que alguna de estas condiciones resulte inválida, nula o por cualquier razón
          inaplicable, tal condición se considerará separable y no afectará la validez y
          aplicabilidad de ninguna de las demás condiciones.
        </p>
      </div>
      <FooterPageComponent />
    </div>
  );
};

export default TermsAndConditions;
