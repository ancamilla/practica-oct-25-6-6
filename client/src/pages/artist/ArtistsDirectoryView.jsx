import { useEffect, useState } from 'react';
import { axiosResponse } from '../../helpers/responses.js';
import { useUser } from '../../context/userContext.jsx';
import ClientLayout from '../../layouts/ClientLayout.jsx';
import ArtistLayout from '../../layouts/ArtistLayout.jsx';

const ArtistsDirectoryView = () => {
  const { user } = useUser();
  const Layout = user?.roleId === 3 ? ArtistLayout : ClientLayout;
  const [artists, setArtists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchArtists = async () => {
      setIsLoading(true);
      const { error, data, msg } = await axiosResponse({ url: '/artist/directory' });

      if (!isMounted) return;

      if (error) {
        setErrorMessage(msg || 'No fue posible cargar el directorio de artistas.');
        setArtists([]);
      } else {
        setErrorMessage('');
        setArtists(Array.isArray(data) ? data : []);
      }

      setIsLoading(false);
    };

    fetchArtists();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Layout>
      <section className="px-4 py-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          <header>
            <p className="text-sm font-semibold uppercase tracking-wide text-magenta">Directorio</p>
            <h1 className="text-3xl font-bold text-gray-800">Artistas registrados</h1>
            <p className="mt-2 text-sm text-gray-600">
              Revisa los datos de contacto y mira las obras que cada artista ha compartido en Creatimatch.
            </p>
          </header>

          {isLoading ? (
            <div className="rounded-lg border border-gray-200 bg-white p-6 text-center text-gray-600 shadow-sm">
              Cargando artistas...
            </div>
          ) : errorMessage ? (
            <div className="rounded-lg border border-danger bg-white p-6 text-center text-danger shadow-sm">
              {errorMessage}
            </div>
          ) : artists.length === 0 ? (
            <div className="rounded-lg border border-gray-200 bg-white p-6 text-center text-gray-600 shadow-sm">
              Aún no hay artistas disponibles en el directorio.
            </div>
          ) : (
            <ul className="flex flex-col gap-5">
              {artists.map((artist) => {
                const profileImage = artist.profileImage?.[0];
                const imageSrc =
                  profileImage?.publicUrl || profileImage?.data || '/assets/images/ProfileImages.svg';

                return (
                  <li key={artist.artistId} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                      <img
                        src={imageSrc}
                        alt={`Foto de ${artist.name || 'artista'}`}
                        className="h-20 w-20 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h2 className="text-xl font-semibold text-gray-800">
                          {artist.name} {artist.lastName}
                        </h2>
                        {artist.experience && (
                          <p className="text-sm text-gray-600">Experiencia: {artist.experience}</p>
                        )}
                        {(artist.specialities || []).length > 0 && (
                          <p className="text-sm text-gray-600">
                            Especialidades: {artist.specialities.join(', ')}
                          </p>
                        )}
                        {(artist.styles || []).length > 0 && (
                          <p className="text-sm text-gray-600">Estilos: {artist.styles.join(', ')}</p>
                        )}
                        {artist.email && (
                          <p className="text-sm text-gray-600">Contacto: {artist.email}</p>
                        )}
                      </div>
                    </div>

                    {(artist.files || []).length > 0 && (
                      <div className="mt-4">
                        <h3 className="text-sm font-semibold text-gray-700">Obras compartidas</h3>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {artist.files.map((file) => (
                            <a
                              key={file.id || `${file.name}-${file.publicUrl || file.data}`}
                              href={file.publicUrl || file.data}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center rounded-full border border-magenta px-3 py-1 text-xs font-medium text-magenta transition-colors hover:bg-magenta hover:text-white"
                            >
                              {file.name || 'Ver archivo'}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ArtistsDirectoryView;