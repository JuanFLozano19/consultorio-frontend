import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './sections/about/about';
import { Activity } from './sections/activity/activity';
import { Booking } from './sections/booking/booking';
import { Faq } from './sections/faq/faq';
import { Adviento } from './sections/adviento/adviento';
import { Ritmo } from './sections/ritmo/ritmo';
import { Pesebre } from './sections/pesebre/pesebre';
import { RinconNavideno } from './sections/rincon-navideno/rincon-navideno';
import { Propositos } from './sections/propositos/propositos';
import { Inocentes } from './sections/inocentes/inocentes';
import { Uvas } from './sections/uvas/uvas';
import { FechaEspecialSec } from './sections/fecha-especial/fecha-especial';
import { ProximasFechas } from './sections/proximas-fechas/proximas-fechas';
import { ConsejoDia } from './sections/consejo-dia/consejo-dia';
import { Cumpleanos } from './sections/cumpleanos/cumpleanos';
import { BlogHome } from './sections/blog-home/blog-home';
import { Recuperate } from './sections/recuperate/recuperate';
import { ChequeoInicio } from './sections/chequeo-inicio/chequeo-inicio';
import { CartaFuturo } from './sections/carta-futuro/carta-futuro';
import { GaleriaAnio } from './sections/galeria-anio/galeria-anio';
import {
  cartaEscribirActiva,
  cartaLista,
  chequeoInicioActivo,
  galeriaAnioActiva,
  leerCarta,
  recuperateActivo,
} from '../../core/config/anio-nuevo';
import { fechaEspecialDe } from '../../core/config/fechas-especiales';
import { esDiaInocentes, uvasActivo } from '../../core/config/fiestas-fin';
import { propositosActivo } from '../../core/config/propositos';
import { NavidadFx } from './sections/navidad-fx/navidad-fx';
import { hoyTemporada, temporadaActiva } from '../../core/config/temporada';
import { ritmoActivo } from '../../core/config/ritmo';
import { Descargables } from './sections/descargables/descargables';
import { Preguntale } from './sections/preguntale/preguntale';
import { Galeria } from './sections/galeria/galeria';
import { Manifiesto } from './sections/manifiesto/manifiesto';
import { Cinta } from './sections/cinta/cinta';
import { Preparar } from './sections/preparar/preparar';
import { Herramientas } from './sections/herramientas/herramientas';
import { MitoDatoJuego } from './sections/mito-dato/mito-dato';
import { Pasos } from './sections/pasos/pasos';
import { Progreso } from '../../shared/components/progreso/progreso';
import { Novedades } from './sections/novedades/novedades';
import { Noticias } from './sections/noticias/noticias';
import { Videos } from './sections/videos/videos';
import { TestActividad } from './sections/test-actividad/test-actividad';
import { Recordatorio } from './sections/recordatorio/recordatorio';
import { Temporada } from './sections/temporada/temporada';
import { Instagram } from './sections/instagram/instagram';
import { Footer } from './sections/footer/footer';
import { Header } from './sections/header/header';
import { Hero } from './sections/hero/hero';
import { Location } from './sections/location/location';
import { Services } from './sections/services/services';
import { WhatsappFloat } from './sections/whatsapp-float/whatsapp-float';

@Component({
  selector: 'app-home-page',
  imports: [
    Ritmo,
    Header,
    Hero,
    Services,
    Activity,
    About,
    Galeria,
    Manifiesto,
    Cinta,
    Preparar,
    Herramientas,
    MitoDatoJuego,
    Pasos,
    Progreso,
    Novedades,
    Noticias,
    Videos,
    TestActividad,
    Recordatorio,
    Temporada,
    Booking,
    Faq,
    Adviento,
    Pesebre,
    RinconNavideno,
    Propositos,
    Inocentes,
    Uvas,
    FechaEspecialSec,
    ProximasFechas,
    ConsejoDia,
    Cumpleanos,
    BlogHome,
    Recuperate,
    ChequeoInicio,
    CartaFuturo,
    GaleriaAnio,
    NavidadFx,
    Descargables,
    Preguntale,
    Instagram,
    Location,
    Footer,
    WhatsappFloat,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-progreso />
    <app-temporada />
    @if (navidad) {
      <app-navidad-fx />
    }
    <app-header />
    <main>
      <app-hero />
      @if (fecha) {
        @defer (on viewport; prefetch on idle) {
          <app-fecha-especial />
        } @placeholder {
          <div id="fecha-especial" class="diferido" style="--h-d: 640px; --h-m: 1300px"></div>
        }
      }
      @if (inocentes) {
        @defer (on viewport; prefetch on idle) {
          <app-inocentes />
        } @placeholder {
          <div id="inocentes" class="diferido" style="--h-d: 700px; --h-m: 1300px"></div>
        }
      }
      @if (uvas) {
        @defer (on viewport; prefetch on idle) {
          <app-uvas />
        } @placeholder {
          <div id="uvas" class="diferido" style="--h-d: 800px; --h-m: 1300px"></div>
        }
      }
      @if (galeriaAnio) {
        @defer (on viewport; prefetch on idle) {
          <app-galeria-anio />
        } @placeholder {
          <div id="galeria-anio" class="diferido" style="--h-d: 950px; --h-m: 930px"></div>
        }
      }
      <app-manifiesto />
      <app-cinta />
      @defer (on viewport; prefetch on idle) {
        <app-consejo-dia />
      } @placeholder {
        <div id="consejo" class="diferido" style="--h-d: 200px; --h-m: 330px"></div>
      }
      <app-services />
      @if (propositos) {
        @defer (on viewport; prefetch on idle) {
          <app-propositos />
        } @placeholder {
          <div id="propositos" class="diferido" style="--h-d: 1000px; --h-m: 1900px"></div>
        }
      }
      @if (recuperate) {
        @defer (on viewport; prefetch on idle) {
          <app-recuperate />
        } @placeholder {
          <div id="recuperate" class="diferido" style="--h-d: 900px; --h-m: 2100px"></div>
        }
      }
      @if (chequeoInicio) {
        @defer (on viewport; prefetch on idle) {
          <app-chequeo-inicio />
        } @placeholder {
          <div id="chequeo-inicio" class="diferido" style="--h-d: 1100px; --h-m: 1900px"></div>
        }
      }
      @if (carta) {
        @defer (on viewport; prefetch on idle) {
          <app-carta-futuro />
        } @placeholder {
          <div id="carta-futuro" class="diferido" style="--h-d: 720px; --h-m: 1150px"></div>
        }
      }
      @if (navidad) {
        @defer (on viewport; prefetch on idle) {
          <app-adviento />
        } @placeholder {
          <div id="adviento" class="diferido" style="--h-d: 1500px; --h-m: 2400px"></div>
        }
        @defer (on viewport; prefetch on idle) {
          <app-rincon-navideno />
        } @placeholder {
          <div id="rincon-navideno" class="diferido" style="--h-d: 1000px; --h-m: 1650px"></div>
        }
      }
      @if (ritmo) {
        @defer (on viewport; prefetch on idle) {
          <app-ritmo />
        } @placeholder {
          <div id="ritmo" class="diferido" style="--h-d: 1100px; --h-m: 2300px"></div>
        }
      }
      @defer (on viewport; prefetch on idle) {
        <app-activity />
      } @placeholder {
        <div id="actividad" class="diferido" style="--h-d: 1153px; --h-m: 1781px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-test-actividad />
      } @placeholder {
        <div id="test-actividad" class="diferido" style="--h-d: 1028px; --h-m: 1088px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-herramientas />
      } @placeholder {
        <div id="herramientas" class="diferido" style="--h-d: 827px; --h-m: 930px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-mito-dato />
      } @placeholder {
        <div id="mito-o-dato" class="diferido" style="--h-d: 769px; --h-m: 774px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-videos />
      } @placeholder {
        <div id="videos" class="diferido" style="--h-d: 940px; --h-m: 1046px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-galeria />
      } @placeholder {
        <div id="galeria" class="diferido" style="--h-d: 946px; --h-m: 921px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-about />
      } @placeholder {
        <div id="sobre-mi" class="diferido" style="--h-d: 700px; --h-m: 1260px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-pasos />
      } @placeholder {
        <div id="primera-consulta" class="diferido" style="--h-d: 702px; --h-m: 945px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-preparar />
      } @placeholder {
        <div id="preparar" class="diferido" style="--h-d: 887px; --h-m: 1260px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-descargables />
      } @placeholder {
        <div id="descargables" class="diferido" style="--h-d: 900px; --h-m: 1500px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-booking />
      } @placeholder {
        <div id="reserva" class="diferido" style="--h-d: 1365px; --h-m: 2163px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-recordatorio />
      } @placeholder {
        <div id="recordatorio" class="diferido" style="--h-d: 493px; --h-m: 732px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-faq />
      } @placeholder {
        <div id="preguntas" class="diferido" style="--h-d: 669px; --h-m: 1112px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-preguntale />
      } @placeholder {
        <div id="preguntale" class="diferido" style="--h-d: 700px; --h-m: 1200px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-blog-home />
      } @placeholder {
        <div id="blog" class="diferido" style="--h-d: 520px; --h-m: 1100px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-noticias />
      } @placeholder {
        <div id="noticias" class="diferido" style="--h-d: 1266px; --h-m: 2329px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-novedades />
      } @placeholder {
        <div id="novedades" class="diferido" style="--h-d: 947px; --h-m: 922px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-proximas-fechas />
      } @placeholder {
        <div id="fechas" class="diferido" style="--h-d: 560px; --h-m: 1500px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-cumpleanos />
      } @placeholder {
        <div id="cumpleanos" class="diferido" style="--h-d: 640px; --h-m: 1150px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-instagram />
      } @placeholder {
        <div class="diferido" style="--h-d: 467px; --h-m: 730px"></div>
      }
      @defer (on viewport; prefetch on idle) {
        <app-location />
      } @placeholder {
        <div id="ubicacion" class="diferido" style="--h-d: 822px; --h-m: 1121px"></div>
      }
    </main>
    @if (navidad) {
      @defer (on viewport; prefetch on idle) {
        <app-pesebre />
      } @placeholder {
        <div class="diferido" style="--h-d: 340px; --h-m: 280px"></div>
      }
    }
    <app-footer />
    <app-whatsapp-float />
  `,
})
export class HomePage {
  protected readonly navidad = temporadaActiva(hoyTemporada());
  /** 7 ene – 7 feb: plan «Vuelve a tu ritmo». */
  protected readonly ritmo = ritmoActivo(hoyTemporada());
  protected readonly propositos = propositosActivo(hoyTemporada());
  protected readonly inocentes = esDiaInocentes(hoyTemporada());
  protected readonly uvas = uvasActivo(hoyTemporada());
  /** Día de la Madre, Día del Médico, Día del Corazón… (ver fechas-especiales.ts). */
  protected readonly fecha = !!fechaEspecialDe(hoyTemporada());
  /** Secciones de comienzo de año (ver anio-nuevo.ts). */
  protected readonly recuperate = recuperateActivo(hoyTemporada());
  protected readonly chequeoInicio = chequeoInicioActivo(hoyTemporada());
  protected readonly galeriaAnio = galeriaAnioActiva(hoyTemporada());
  /** La carta se escribe a comienzo de año y vuelve a aparecer el día que se abre. */
  protected readonly carta =
    cartaEscribirActiva(hoyTemporada()) ||
    (typeof window !== 'undefined' &&
      (() => {
        const c = leerCarta();
        return !!c && cartaLista(c.abre, hoyTemporada());
      })());
}
