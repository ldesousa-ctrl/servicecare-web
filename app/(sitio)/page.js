import Encabezado from '@/components/Encabezado'
import Carrusel from '@/components/Carrusel'
import { TarjetaServicio, TarjetaTestimonio, TestimonioVacio } from '@/components/Tarjetas'
import {
  IconoCamion, IconoCheck, IconoCorreo, IconoEquipo, IconoEscudo, IconoGota, IconoInstagram,
  IconoReloj, IconoTelefono, IconoUbicacion, IconoWhatsApp,
} from '@/components/Iconos'
import { obtenerContenido } from '@/lib/sanity'
import { enlaceWhatsApp, sitio, telLink } from '@/lib/sitio'

// Vuelve a leer el panel cada 60 segundos: lo que publiquen los dueños aparece en ~1 minuto
export const revalidate = 60

const MSJ_EMPRESA = 'Hola Service Care, somos una empresa y queremos cotizar un servicio de limpieza.'

function Testimonios({ lista, segmento, tono }) {
  if (!lista.length) return <TestimonioVacio segmento={segmento} />
  return (
    <Carrusel etiqueta="Testimonios" tono={tono} auto={7000}>
      {lista.map((t) => <TarjetaTestimonio key={t._id} t={t} />)}
    </Carrusel>
  )
}

export default async function Inicio() {
  const { servicios, testimonios } = await obtenerContenido()

  return (
    <>
      <Encabezado />

      <main id="inicio">
        {/* PORTADA */}
        <section className="portada">
          <div className="contenedor portada__grid">
            <div className="portada__texto">
              <p className="sobretitulo"><span className="punto" /> Tus aliados de limpieza en Lima</p>
              <h1>
                Muebles, alfombras y colchones <em>como nuevos</em>, sin salir de casa.
              </h1>
              <p className="portada__bajada">
                Lavado, desinfección y secado con insumos de primera y equipos profesionales.
                Vamos a tu hogar o a tu empresa.
              </p>
              <div className="portada__acciones">
                <a className="boton boton--whatsapp boton--grande" href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">
                  <IconoWhatsApp /> Cotizar por WhatsApp
                </a>
                <a className="boton boton--contorno boton--grande" href="#residencial">Ver servicios</a>
              </div>
              <ul className="portada__sellos">
                <li><IconoCamion /> Delivery gratis</li>
                <li><IconoCheck /> Cotización sin compromiso</li>
              </ul>
            </div>

            <div className="portada__collage" aria-hidden="true">
              <img className="foto foto--a" src="/fotos/sofa-tres-cuerpos.webp" alt="" />
              <img className="foto foto--b" src="/fotos/oficina-limpieza-banca.webp" alt="" />
              <img className="foto foto--c" src="/fotos/sillas-comedor.webp" alt="" />
              <div className="portada__chapa">
                <IconoGota />
                <span><b>Lavado + desinfección + secado</b>incluidos en cada servicio</span>
              </div>
            </div>
          </div>
        </section>

        {/* FRANJA DE CONFIANZA */}
        <section className="franja" aria-label="Nuestras garantías">
          <div className="contenedor franja__grid">
            <div><IconoEquipo /><span><b>Personal capacitado</b>Técnicos con experiencia</span></div>
            <div><IconoGota /><span><b>Insumos de primera</b>Seguros para telas y familia</span></div>
            <div><IconoEscudo /><span><b>Garantía</b>Puntualidad y confianza</span></div>
            <div><IconoUbicacion /><span><b>A domicilio</b>Lima y alrededores</span></div>
          </div>
        </section>

        {/* SERVICIO RESIDENCIAL */}
        <section id="residencial" className="seccion seccion--residencial">
          <div className="contenedor">
            <header className="seccion__cabecera">
              <p className="sobretitulo sobretitulo--oscuro">Para tu hogar</p>
              <h2>Servicio Residencial</h2>
              <p>
                Tu sala, comedor y dormitorio libres de manchas, ácaros y malos olores.
                Llegamos a tu casa con todo el equipo y te devolvemos tus muebles listos para usar.
              </p>
            </header>

            <h3 className="subtitulo-carrusel">Servicios y promociones</h3>
            <Carrusel etiqueta="Servicios residenciales">
              {servicios.residencial.map((s) => <TarjetaServicio key={s._id} s={s} />)}
            </Carrusel>
            <p className="nota">Precios en soles. Todos incluyen lavado, desinfección y secado.</p>

            <h3 className="subtitulo-carrusel">Lo que dicen nuestros clientes</h3>
            <Testimonios lista={testimonios.residencial} segmento="residencial" />
          </div>
        </section>

        {/* SOLUCIONES CORPORATIVAS */}
        <section id="corporativo" className="seccion seccion--corporativo">
          <div className="contenedor">
            <header className="seccion__cabecera">
              <p className="sobretitulo">Para empresas e instituciones</p>
              <h2>Soluciones Corporativas</h2>
              <p>
                Oficinas, clínicas, hospitales, colegios, hoteles y flotas de buses.
                Coordinamos horarios que no interrumpan tu operación y mantenemos tus espacios impecables.
              </p>
            </header>

            <div className="cotiza">
              <div>
                <h3>¿Necesitas un servicio? Cotiza con nosotros.</h3>
                <p>Te atendemos rápido y te enviamos una propuesta a la medida de tu empresa.</p>
              </div>
              <div className="cotiza__acciones">
                <a className="boton boton--whatsapp" href={enlaceWhatsApp(MSJ_EMPRESA)} target="_blank" rel="noopener noreferrer">
                  <IconoWhatsApp /> Cotizar por WhatsApp
                </a>
                <a className="boton boton--claro" href={`mailto:${sitio.correo}?subject=${encodeURIComponent('Cotización corporativa')}`}>
                  <IconoCorreo /> Escribir un correo
                </a>
              </div>
            </div>

            <h3 className="subtitulo-carrusel">Servicios y promociones</h3>
            <Carrusel etiqueta="Servicios corporativos" tono="oscuro">
              {servicios.corporativo.map((s) => <TarjetaServicio key={s._id} s={s} />)}
            </Carrusel>

            <h3 className="subtitulo-carrusel">Empresas que confían en nosotros</h3>
            <Testimonios lista={testimonios.corporativo} segmento="corporativo" tono="oscuro" />
          </div>
        </section>

        {/* NOSOTROS / POR QUÉ ELEGIRNOS */}
        <section id="nosotros" className="seccion seccion--nosotros">
          <div className="contenedor nosotros__grid">
            <div className="nosotros__fotos">
              <img src="/fotos/alfombra-pasillo.webp" alt="Alfombra de pasillo de oficina recién lavada" loading="lazy" />
              <img src="/fotos/secado-oficina.webp" alt="Equipo de secado profesional trabajando en una oficina" loading="lazy" />
            </div>
            <div>
              <p className="sobretitulo sobretitulo--oscuro">¿Quiénes somos?</p>
              <h2>¿Por qué elegir Service Care?</h2>
              <p>
                Somos una empresa especializada en limpieza de alfombras, muebles y tapices, con años de
                experiencia brindando resultados impecables y atención personalizada.
              </p>
              <ul className="lista-check">
                <li><IconoCheck /> Atención rápida y personalizada</li>
                <li><IconoCheck /> Técnicas modernas de limpieza</li>
                <li><IconoCheck /> Cotización sin compromiso</li>
                <li><IconoCheck /> Servicio a domicilio, con delivery gratuito</li>
                <li><IconoCheck /> Resultados visibles desde el primer lavado</li>
              </ul>
            </div>
          </div>

          <div className="contenedor">
            <ol className="pasos">
              <li><span>1</span><b>Escríbenos</b>Cuéntanos qué necesitas limpiar por WhatsApp o llamada.</li>
              <li><span>2</span><b>Cotizamos gratis</b>Te damos el precio y agendamos el día que prefieras.</li>
              <li><span>3</span><b>Limpiamos en tu espacio</b>Lavado, desinfección y secado sin que muevas nada.</li>
              <li><span>4</span><b>Listo para usar</b>Disfruta tus muebles limpios, frescos y sin olores.</li>
            </ol>
          </div>
        </section>

        {/* GALERÍA */}
        <section className="galeria" aria-label="Trabajos realizados">
          <div className="contenedor">
            <h2 className="galeria__titulo">Trabajos reales, resultados reales</h2>
            <div className="galeria__grid">
              <img src="/fotos/sofa-gris.webp" alt="Sofá gris lavado" loading="lazy" />
              <img src="/fotos/alfombra-oficina-2.webp" alt="Alfombra de oficina lavada" loading="lazy" />
              <img src="/fotos/silla-comedor.webp" alt="Silla de comedor tapizada limpia" loading="lazy" />
              <img src="/fotos/cojines-banca.webp" alt="Cojines de banca de recepción" loading="lazy" />
              <img src="/fotos/sofa-cama-hogar.webp" alt="Sofá cama con equipo de secado" loading="lazy" />
              <img src="/fotos/sillas-comedor-2.webp" alt="Sillas de comedor lavadas" loading="lazy" />
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="seccion seccion--contacto">
          <div className="contenedor contacto__grid">
            <div>
              <p className="sobretitulo">Contáctanos hoy mismo</p>
              <h2>Agenda tu limpieza</h2>
              <p className="contacto__bajada">Delivery y cotización totalmente gratis. Respondemos rápido.</p>
              <a className="boton boton--whatsapp boton--grande" href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">
                <IconoWhatsApp /> Escríbenos por WhatsApp
              </a>
            </div>
            <ul className="contacto__datos">
              <li>
                <IconoTelefono />
                <span>
                  <small>Teléfonos</small>
                  {sitio.telefonos.map((t, i) => (
                    <span key={t}>{i > 0 && ' / '}<a href={telLink(t)}>{t}</a></span>
                  ))}
                </span>
              </li>
              <li><IconoCorreo /><span><small>Correo</small><a href={`mailto:${sitio.correo}`}>{sitio.correo}</a></span></li>
              <li><IconoReloj /><span><small>Horario</small>{sitio.horario}</span></li>
              <li><IconoUbicacion /><span><small>Cobertura</small>{sitio.cobertura}</span></li>
              <li>
                <IconoInstagram />
                <span><small>Instagram</small><a href={`https://instagram.com/${sitio.instagram}`} target="_blank" rel="noopener noreferrer">@{sitio.instagram}</a></span>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="pie">
        <div className="contenedor pie__fila">
          <img src="/marca/icono.png" alt="Service Care" width="44" height="59" />
          <p>
            <b>{sitio.razonSocial}</b>
            <br />© {new Date().getFullYear()} · Limpieza de muebles, alfombras y tapices en Lima.
          </p>
        </div>
      </footer>

      <a className="whatsapp-flotante" href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp">
        <IconoWhatsApp width={30} height={30} />
      </a>
    </>
  )
}
