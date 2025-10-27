import React, { useEffect, useRef, useState } from 'react';
import FooterPageComponent from '../../components/landing/FooterPageComponent.jsx';
import UserInfoNavbarComponent from '../../components/Navbar/UserInfoNavbarComponent.jsx';
import { useUser } from '../../context/userContext.jsx';
import { useNavigate } from 'react-router-dom';
import { verifyUserLogin } from '../../services/AuthServices.js';

const PrivacyPolicyView = () => {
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
          <strong>
            <span style={{ fontSize: '14pt', fontFamily: 'Verdana,sans-serif' }}>
              Políticas de Privacidad de CREATIMATCH{' '}
            </span>
          </strong>
        </p>

        <p>
          <br />
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>1.&nbsp;</span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              ¿Qué encontrarás en esta política?&nbsp;
            </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Este documento, en adelante “Política de Privacidad de&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH</span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            ” o “Política”, explica en detalle los tipos de Datos Personales que recolectamos acerca
            de ti cuando interactúas directa o indirectamente, con&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              CREATIMATCH&nbsp;
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            (en adelante&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH</span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>)&nbsp;</span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            También explica cómo utilizamos y resguardamos tus Datos Personales, con quién los
            compartimos, cuáles son tus derechos, la forma en qué puedes ejercerlos, nuestro enfoque
            y como respetamos tu privacidad, responsable del tratamiento, entre otros.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <br />
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>2.&nbsp;</span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Nuestro enfoque para respetar su privacidad{' '}
            </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Nosotros,&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              CREATIMATCH&nbsp;
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            somos responsables de ciertas actividades de procesamiento de sus datos personales
            dentro de la aplicación web o de descarga&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              CREATIMATCH&nbsp;
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            (la "Aplicación").&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>En&nbsp;</span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH</span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            , una plataforma innovadora que está revolucionando la conexión entre clientes y
            artistas, valoramos tanto la creatividad como la confianza de nuestros usuarios. Nos
            dedicamos a democratizar el acceso a servicios creativos, abriendo nuevas oportunidades
            para artistas emergentes y ofreciendo soluciones personalizadas para una amplia variedad
            de necesidades artísticas.&nbsp;
          </span>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Con sede en la región de Coquimbo, estamos construyendo una red sólida que cree en el
            poder del arte para transformar espacios y experiencias, haciéndolo accesible para&nbsp;
          </span>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            todos. En línea con este compromiso, también ponemos como prioridad la protección de su
            privacidad. Su información será tratada con responsabilidad, asegurando que cada
            interacción en&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            sea segura, transparente y respetuosa con sus derechos.&nbsp;
          </span>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Respetamos mucho su privacidad y nos comprometemos a protegerla mediante el cumplimiento
            de esta declaración de privacidad.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Nos comprometemos a ser transparentes contigo proporcionando información clara sobre qué
            datos personales recopilamos; qué hacemos con él y por qué; a quién se lo revelamos;
            cómo protegemos los datos personales y qué opciones tiene con respecto al uso de sus
            datos personales por parte de nosotros y de terceros.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Lo anterior se encuentra ajustado a lo dispuesto en al artículo 19 N°4 de la
            Constitución Política de la República de Chile y a la Ley 21.719&nbsp;
          </span>
          <span style={{ fontSize: '11pt', fontFamily: 'Calibri,sans-serif' }}>que&nbsp;</span>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            regula la protección y el tratamiento de los datos personales y crea la agencia de
            protección de datos personales, principios OCDE y buenas prácticas en materia de
            protección de datos personales.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            No solicitamos información ni nos dirigimos a personas menores de 18 años. No
            recopilamos de forma consciente ninguna información relacionada con niños menores de 18
            años. Al enviarnos información, usted declara que es mayor de 18 años y, si descubrimos
            que un menor de 18 años nos ha proporcionado información personal, procederemos a
            eliminar rápidamente dicha información personal de nuestros sistemas.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            En tanto responsable de sus datos personales, y como parte de la de política de
            transparencia,&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            les informa la presente política de manejo de datos personales.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <br />
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>3.&nbsp;</span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Responsable del tratamiento{' '}
            </span>
          </strong>
        </p>
        <p>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Nombre:&nbsp;
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Creatimatch SpA&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>RUT:&nbsp;</span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            77.924.748-1&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Domicilio:&nbsp;
            </span>
          </strong>
          <span
            style={{
              color: '#222222',
              backgroundColor: '#ffffff',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Calle Colón 352 oficina 318, La Serena.
          </span>
          <span
            style={{
              color: '#222222',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            &nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Teléfono:&nbsp;
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>+955264834</span>
        </p>
        <p>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Contacto: CREATIMATCH@GMAIL.COM&nbsp;
            </span>
          </strong>
        </p>
        <p>
          <br />
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>4.&nbsp;</span>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Definiciones{' '}
            </span>
          </strong>
        </p>
        <p>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Para efectos de la presente Política de Privacidad, las palabras que a continuación se
            definen tendrán el significado asignado en esta sección.&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Autorización
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            :&nbsp;
          </span>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            El Tratamiento de datos personales por parte de&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              CREATIMATCH&nbsp;
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            requiere del consentimiento libre, previo, expreso e informado del Titular.&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Sociedad
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            :&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH</span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            .&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Titular
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            : Persona natural a quien corresponden los datos personales.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Dato Personal
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            : Los datos personales son cualquier información relativa a una persona física viva
            identificada o identificable. Las distintas informaciones, que recopiladas pueden llevar
            a la identificación de una determinada persona, también constituyen datos de carácter
            personal. Son algunos ejemplos de datos personales los siguientes: nombre, cédula de
            ciudadanía, dirección, correo electrónico, número telefónico, estado civil, datos de
            salud, huella dactilar, salario, bienes, entre otros.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Dato Personal Sensible
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            : Se refiere a una categoría más estrecha que abarca los datos que afectan a los
            aspectos más íntimos de las personas físicas. Según el contexto cultural, social o
            político, esta categoría podría abarcar, por ejemplo, datos relacionados con la salud
            personal, las preferencias sexuales o vida sexual, las creencias religiosas, filosóficas
            o morales, la afiliación sindical, los datos genéticos, los datos biométricos dirigidos
            a identificar de manera unívoca a una persona física, las opiniones políticas o el
            origen racial o étnico, información sobre cuentas bancarias, documentos oficiales,
            información recopilada de niños y niñas o geolocalización personal. En ciertas
            circunstancias podría considerarse que estos datos merecen protección especial porque,
            si se manejan o divulgan de manera indebida, podrían conducir a graves perjuicios para
            la persona o a discriminación ilegítima o arbitraria.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Encargado del Tratamiento
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            : Persona natural o jurídica, pública o privada, que por sí misma o en asocio con otros,
            realice el Tratamiento de Datos Personales por cuenta del Responsable del Tratamiento de
            Datos Personales.&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Responsables del Tratamiento
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            : Persona natural o jurídica, pública o privada, que por sí misma o en asocio con otros,
            decida sobre la base de datos y/o el Tratamiento
          </span>
        </p>
        <p>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            de los Datos. Para efectos de esta política, la Sociedad es la Responsable del
            Tratamiento de tus Datos Personales.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Tratamiento
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            : Cualquier operación o conjunto de operaciones sobre Datos Personales, tales como la
            recolección, almacenamiento, uso, circulación o supresión. Se refiere a los
            procedimientos técnicos, de carácter automatizado o no, que permitan recolectar,
            almacenar, grabar, organizar, elaborar, seleccionar, extraer, confrontar, interconectar,
            disociar, comunicar, ceder, transferir, transmitir o cancelar datos de carácter
            personal, o utilizarlos en cualquier otra forma.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <br />
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>5.&nbsp;</span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>Principios </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Para garantizar que en todo Tratamiento de Datos Personales que realicemos, siempre
            respetamos los derechos que la Constitución y leyes vigentes han consagrado, queremos
            darte a conocer los principios que nos inspiran:&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Principio de licitud del Tratamiento
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            . Solo Trataremos tus Datos Personales con sujeción a la ley.&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Principio de finalidad
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            . Solo Trataremos tus Datos para los fines específicos, explícitos y lícitos que te
            hayamos informado.&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Principio de proporcionalidad
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            . Solo Trataremos los Datos Personales que resulten necesarios en relación con los fines
            del Tratamiento.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Principio de transparencia o claridad
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            . En todo momento procuraremos que nuestras políticas y prácticas de Tratamiento de
            Datos Personales sean accesibles y estén a disposición de cualquier titular de manera
            precisa, clara, inequívoca y gratuita.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Principio de seguridad
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            . En el Tratamiento de tus Datos Personales, aplicaremos medidas de seguridad técnicas y
            organizativas que nos permitan proteger tus Datos Personales contra el Tratamiento no
            autorizado e ilícito y contra su pérdida, filtración, daño, accidental o
            destrucción.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Principio de responsabilidad
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            .&nbsp;
          </span>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Como responsables de tus datos, adoptaremos e implementaremos medidas técnicas y
            organizacionales apropiadas y efectivas para asegurar y demostrar que el tratamiento se
            realiza en conformidad con estos Principio&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Principio de confidencialidad.{' '}
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Guardaremos de manera confidencial tus Datos y estableceremos controles y medidas
            adecuadas para preservar dicha confidencialidad.
          </span>
        </p>
        <p>
          <br />
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>6.&nbsp;</span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Derechos que tienes como titular de tus Datos Personales{' '}
            </span>
          </strong>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            A continuación encontrarás una descripción detallada de tus derechos y como poder
            ejercerlos y que corresponden a los siguientes:&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Derecho de Acceso
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            .&nbsp;
          </span>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            El derecho de acceso se define como el derecho que tiene toda persona a obtener
            información sobre el tratamiento de sus datos personales. Le permite averiguar en el
            banco de datos de&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              CREATIMATCH&nbsp;
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            si sus datos personales están siendo usados y además, solicitar la información sobre el
            origen de dichos datos y además, las comunicaciones realizada con su uso.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Derecho de rectificación
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            . Es la facultad de todo titular de datos para solicitar la rectificación de aquellos
            datos que le conciernen, y que sean datos erróneos, inexactos, equívocos o
            incompletos.&nbsp;
          </span>
        </p>
        <p>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Dato erróneo: El falso o equivocado.&nbsp;
          </span>
        </p>
        <p>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Dato inexacto: Falto de fidelidad.&nbsp;
          </span>
        </p>
        <p>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Dato equívoco: Que produzca confusión o interpretaciones diversas. Dato incompleto:
            Aquél que le falta información.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Derecho de supresión.&nbsp;
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            El derecho de supresión permite a los titulares solicitar la eliminación de sus datos
            personales cuando estos ya no sean necesarios para los fines para los que fueron
            recopilados, o cuando hayan retirado su consentimiento, siempre que no exista una
            obligación legal de conservarlos. En&nbsp;
          </span>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              CREATIMATCH
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            , respetamos su decisión de eliminar sus datos personales y estamos comprometidos a
            procesar dicha solicitud de manera efectiva. Para ejercer este derecho, los titulares
            pueden enviar una solicitud de supresión a través de nuestros canales de contacto.&nbsp;
          </span>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              CREATIMATCH&nbsp;
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            evaluará cada solicitud y eliminará los datos personales del titular de sus sistemas,
            excepto en aquellos casos donde la ley requiera su conservación. Este proceso garantiza
            el cumplimiento de nuestras obligaciones legales mientras mantenemos el compromiso con
            la privacidad de nuestros usuarios.
          </span>
          <span style={{ fontSize: '10pt', fontFamily: 'Arial,sans-serif' }}>
            . La revocación y/o supresión procederá́ cuando en el marco del tratamiento realizado por
            el Responsable o Encargado se haya incurrido en conductas contrarias a la Ley N° 19.628
            y/o la Constitución Política de la Republica.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Derecho de oposición
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            . Es el derecho que tienen los titulares para que no haga uso del tratamiento de sus
            datos personales o que cese en el mismo en los supuestos de relación comercial.
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Derecho de portabilidad de los datos
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            . El titular de datos tiene derecho a solicitar y recibir del responsable, una copia de
            los datos personales que le conciernen de manera estructurada, en un formato genérico y
            de uso común, que permita ser operado por distintos sistemas y, a comunicarlos o
            transferirlos a otro responsable de datos.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <br />
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>7.&nbsp;</span>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Ejercicio de los anteriores derechos que le asisten{' '}
            </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Para ejercer cualquiera de estos derechos pueden dirigirse a&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              CREATIMATCH SPA{' '}
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>ubicado&nbsp;</span>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            en&nbsp;
          </span>
          <span
            style={{
              color: '#222222',
              backgroundColor: '#ffffff',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Calle Colón 352 oficina 318, La Serena
          </span>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            , Chile, o enviar un correo electrónico&nbsp;
          </span>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              CREATIMATCH@GMAIL.COM{' '}
            </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <br />
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>8.&nbsp;</span>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              ¿Qué datos recopilamos?{' '}
            </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            ¡Nos alegra que comparta sus datos personales con nosotros! Queremos que su experiencia
            con nosotros sea lo más alegre, significativa y sencilla posible. Para lograr esto,
            recopilamos cierta información sobre usted, que nos permitirá entregarle el mejor
            servicio.&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Datos que nos proporcionas directamente
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            .&nbsp;
          </span>
        </p>
        <p>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Recogemos información directamente sobre usted cuando introduce información en nuestros
            servicios o nos envíe mensajes.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Recogeremos datos personales incluyendo, pero sin limitarse a ello, su nombre real,
            apellido, número de teléfono, ubicación, dirección de correo electrónico, usuario de
            Facebook, Instagram, twitter, página web, estilos de arte, años de experiencia,
            especialidades, restricciones, fotografía, fotografías / portafolio de trabajo,&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Para una mejor experiencia de servicio, puedes compartirnos datos financieros
            transaccionales como: RUT, banco, tipo de cuenta bancaria, número de cuenta. En caso de
            que aceptes compartir Datos Personales de carácter comercial, solo se hará para&nbsp;
          </span>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            entregar un mejor servicio por parte de&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH</span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            , por ejemplo, para hacer la transferencia de los trabajos realizados.&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Datos derivados de
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            :&nbsp;
          </span>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Otras fuentes de información tales como: fuentes de acceso de carácter público, por
            ejemplo, tú fecha de nacimiento disponible en el registro civil.
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            La navegación que realizas en los sitios web y aplicaciones móviles de&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH</span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            , por ejemplo, el tipo de dispositivo con el que te conectas a ellos, tu sistema
            operativo y navegador web, el número identificador de tu dispositivo de red (dirección
            MAC) o tu dirección IP, entre otros.&nbsp;
          </span>
        </p>
        <p>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Cookies y otras tecnologías similares&nbsp;
            </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              CREATIMATCH&nbsp;
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            puede eventualmente utilizar cookies cuando un Usuario navega por el Portal de&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH</span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            . A través de las cookies, resulta posible que el Portal de&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              CREATIMATCH&nbsp;
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            reconozca a los Usuarios después de que éstos hayan visitado por primera vez el Portal,
            sin necesidad de configurar determinadas opciones de visualización o técnicas del Portal
            cada vez que lo visiten. Las cookies se asocian únicamente con un Usuario anónimo y su
            ordenador, y no proporcionan por sí el nombre y apellidos del Usuario.&nbsp;
          </span>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Las cookies utilizadas no pueden leer datos de su disco duro ni leer cookies creadas por
            otros proveedores o páginas de Internet.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            El Usuario tiene la posibilidad de configurar su navegador para ser avisado en pantalla
            de la recepción de cookies y para impedir la instalación de cookies en su disco duro.
            Por favor, consulte las instrucciones y manuales de su navegador para ampliar esta
            información.&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Por favor ver Política de Cookies de CREATIMATCH
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>.&nbsp;</span>
        </p>
        <p>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Otra información&nbsp;
            </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>En&nbsp;</span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH</span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            , estamos constantemente mejorando nuestros Servicios, lo que significa que recibimos
            nuevos datos y creamos nuevos modos de utilizar los datos. Nuestros Servicios son
            dinámicos y con frecuencia introducimos nuevas funcionalidades, que pueden requerir la
            recopilación de nueva información. En la eventualidad de recabar datos personales muy
            diferentes o si cambiamos en gran medida el modo en que recopilamos, usamos o
            compartimos tus datos, te lo notificaremos y también podríamos modificar esta Política
            de privacidad.
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <br />
        </p>
        <p>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            9.&nbsp;
          </span>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              FINALIDAD DE LOS DATOS{' '}
            </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            En virtud del consentimiento que nos entregas al aceptar esta Política, estamos
            legitimados para hacer tratamiento de tus datos para llevar a cabo los servicios
            entregados por&nbsp;
          </span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>CREATIMATCH</span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            . Eso significa que nos Autorizas a:&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            1) Identificación y personalización del perfil: Para identificarte y personalizar tu
            perfil en nuestra plataforma con datos como nombre, apellido, nombre de usuario, y
            perfiles de redes sociales.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            2) Facilitar la comunicación: Utilizamos tu número de teléfono y dirección de correo
            electrónico para que puedas comunicarte con otros usuarios y con nuestro equipo de
            soporte.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            3) Conexión con clientes: Los datos sobre tus estilos de arte, años de experiencia,
            especialidades y portafolio nos permiten conectar a los artistas con clientes de acuerdo
            a sus necesidades específicas y preferencias creativas.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            4) Mejorar la experiencia en la plataforma: Al conocer tus intereses y habilidades,
            optimizamos las recomendaciones y te brindamos oportunidades más relevantes para tu
            perfil.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            5) Gestión de transacciones financieras: Los datos financieros (RUT, banco, tipo de
            cuenta, número de cuenta) son utilizados exclusivamente para procesar pagos seguros por
            los servicios realizados a través de nuestra plataforma.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            6) Seguridad y prevención de fraudes: Recopilamos esta información para proteger la
            integridad de las transacciones y garantizar que las interacciones entre clientes y
            artistas se realicen de forma segura.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'left' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            7) Cumplimiento legal: En ciertos casos, utilizaremos tus datos para cumplir con
            normativas y obligaciones legales relacionadas con la prestación de servicios;&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'left' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            8) Personalización del perfil: Para que los clientes puedan identificarte
            visualmente&nbsp;
          </span>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            en la plataforma y así facilitar una conexión más cercana y confiable.{' '}
          </span>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            9) Promoción de tu trabajo: La fotografía también se utiliza en la promoción de tu
            perfil dentro de la plataforma, ayudando a que los clientes tengan una imagen más
            completa de ti como artista.&nbsp;
          </span>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>10)</span>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Con fines de servicio y atención al cliente&nbsp;
          </span>
        </p>
        <p>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Utilizamos información adicional sobre nuestros usuarios y la información no personal
            que recogemos:
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>1)&nbsp;</span>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Para mejorar el diseño, la funcionalidad y el contenido de nuestra página web y nuestros
            servicios y para permitirnos personalizar su experiencia con nuestros servicios;&nbsp;
          </span>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>2)&nbsp;</span>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Para proporcionar, mantener, personalizar, proteger, mejorar y desarrollar nuestros
            productos, programas y servicios y para operar nuestro negocio;&nbsp;
          </span>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>3)&nbsp;</span>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Para analizar el uso y el rendimiento de nuestra página web y nuestros servicios;&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>4)&nbsp;</span>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Para adaptar la visualización para nosotros y nuestros socios, socios comerciales y
            terceros seleccionados para ofrecerle productos, programas o servicios.&nbsp;
          </span>
        </p>
        <p>
          <br />
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>10.&nbsp;</span>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              ¿Con quién compartimos sus datos personales?&nbsp;
            </span>
          </strong>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Sus Datos Personales son recopilados y procesados inicialmente por nosotros y no
            vendemos sus Datos Personales.&nbsp;
          </span>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Sin embargo, para llevar a cabo nuestro negocio, necesitamos trabajar con proveedores de
            servicios y socios comerciales que procesarán sus Datos Personales.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Somos responsables de cualquier intercambio de sus datos personales y de asegurarnos de
            que sus datos personales estén seguros cuando se comparten con terceros, como se
            establece a continuación.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Compartimos sus datos personales con nuestros proveedores de servicios que procesan los
            datos personales en nuestro nombre, lo que significa que seguimos siendo responsables de
            los datos que procesan. Actualmente, compartimos sus datos personales con las siguientes
            categorías de proveedores de servicios:&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
              Proveedores de servicios de TI
            </span>
          </strong>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            : para funcionalidades específicas y alojamiento, que procesará los datos personales en
            nuestro nombre y siguiendo nuestras instrucciones para garantizar operaciones de TI
            buenas y seguras. Solo compartimos sus datos personales con nuestros proveedores de
            servicios de TI si es necesario para que cumplan con sus obligaciones hacia nosotros de
            acuerdo con el contrato que tenemos con ellos.&nbsp;
          </span>
        </p>
        <p>
          <span style={{ fontSize: '10pt', fontFamily: 'Verdana,sans-serif' }}>
            Si tiene alguna pregunta sobre cómo compartimos sus datos personales o desea saber más
            sobre con quién compartimos sus datos personales, no dude en contactarnos.
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Otras empresas proveedoras
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            : Podemos divulgar su información a nuestros socios o subsidiarios actuales o futuros
            para fines de investigación, marketing y otros fines coherentes con esta Política de
            Privacidad. En este sentido, podemos requerir compartir su información para poder
            brindarles nuestros servicios, si las empresas nos apoyan en el contexto de ser
            proveedores de servicios que pueden incluir, alojamiento de datos, mantenimiento de
            servidores, análisis de datos, marketing, atención al cliente, servicios de seguridad, y
            protección.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Estos proveedores tienen expresamente prohibido el uso de la información personal para
            fines distintos de los estrictamente previstos en el correspondiente contrato de
            prestación de servicios, y están obligados a mantener la confidencialidad de sus datos,
            así como a adoptar cuantas medidas de seguridad sean necesarias en aras a salvaguardar
            dicha confidencialidad.&nbsp;
          </span>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Todos estos Proveedores tendrán un contrato vigente de prestación de servicios con&nbsp;
          </span>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              CREATIMATCH&nbsp;
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            y solo pueden tratar tus datos para efectos de dar cumplimiento con el encargo
            específico encomendado.&nbsp;
          </span>
        </p>
        <p>
          <br />
        </p>
        <p>
          <span
            style={{
              color: '#222222',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            11.&nbsp;
          </span>
          <strong>
            <span
              style={{
                color: '#222222',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Sobre los Enlaces de terceros&nbsp;
            </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <span
            style={{
              color: '#222222',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            Nuestros Servicios pueden contener enlaces a páginas web y aplicaciones de terceros. El
            acceso y el uso de dichas páginas web y aplicaciones enlazadas no se rige por esta
            Política de Privacidad, sino por las políticas de privacidad de dichos terceros. No
            somos responsables de las prácticas de información de dichas páginas web o aplicaciones
            de terceros, por lo que debe tener cuidado y revisar detenidamente las políticas de
            privacidad aplicables a las páginas web o aplicaciones de terceros a los que se pueda
            acceder a través de nuestra página o servicios.&nbsp;
          </span>
        </p>
        <p>
          <br />
        </p>
        <p>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            12.&nbsp;
          </span>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              Vigencia del tratamiento de datos&nbsp;
            </span>
          </strong>
        </p>
        <p style={{ textAlign: 'justify' }}>
          <strong>
            <span
              style={{
                color: '#1d1d1b',
                fontSize: '10pt',
                fontFamily: 'Verdana,sans-serif'
              }}
            >
              CREATIMATCH&nbsp;
            </span>
          </strong>
          <span
            style={{
              color: '#1d1d1b',
              fontSize: '10pt',
              fontFamily: 'Verdana,sans-serif'
            }}
          >
            mantendrá resguardados sus datos personales mientras dure la relación profesional y
            hasta un plazo máximo de 1 después de terminada esta. Excepcionalmente, en caso de que
            fueran necesarios como prueba en posibles reclamaciones, se conservarán hasta la
            finalización de estas.
          </span>
        </p>
      </div>
      <FooterPageComponent />
    </div>
  );
};

export default PrivacyPolicyView;
