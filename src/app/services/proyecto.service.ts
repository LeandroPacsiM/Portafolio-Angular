import { Injectable, signal } from '@angular/core';
import { Proyecto } from '../components/proyecto-card/proyecto-card';

@Injectable({
  providedIn: 'root'
})
export class ProyectoService {
  private img(path: string): string {
    const base = document.querySelector('base')?.getAttribute('href') || '/';
    const cleanBase = base.replace(/\/$/, '');
    return `${cleanBase}${path}`;
  }

  private readonly proyectos = signal<Proyecto[]>([
    {
      titulo: 'Shopify Backend · Plataforma multitienda',
      descripcion: 'Proyecto académico de comercio electrónico inspirado en Shopify. Cada tienda administra su catálogo y sus pedidos desde un panel propio y ofrece una vitrina y un checkout con Stripe en modo de prueba.',
      slug: 'shopify-backend',
      linkGithub: 'https://github.com/LeandroPacsiM/shopify-backend',
      linkVideoDemo: 'https://www.youtube.com/watch?v=KZqf-LsipOE&t=7s',
      tecnologias: [
        { nombre: 'Java', color: '#ED8B00' },
        { nombre: 'Spring Boot', color: '#6DB33F' },
        { nombre: 'Spring Security', color: '#6DB33F' },
        { nombre: 'React', color: '#61DBFB' },
        { nombre: 'Vite', color: '#A78BFA' },
        { nombre: 'PostgreSQL', color: '#336791' },
        { nombre: 'Stripe', color: '#635BFF' }
      ],
      capturas: [
        { url: this.img('/screenshots/shopify-panel.svg'), descripcion: 'Maqueta del panel donde cada tienda gestiona su catálogo y sus pedidos.' },
        { url: this.img('/screenshots/shopify-checkout.svg'), descripcion: 'Maqueta del checkout con un resumen del pedido y pagos en modo de prueba.' }
      ]
    },
    {
      titulo: 'El Constructor · App móvil y API',
      descripcion: 'App para una ferretería que permite consultar el catálogo, comprar y recoger pedidos con un código. La misma API conecta la caja y los recojos del personal con la gestión de productos y los reportes del administrador.',
      slug: 'el-constructor',
      linkGithub: 'https://github.com/LeandroPacsiM/constructor-app',
      repositoriosAdicionales: [
        { nombre: 'API en GitHub', url: 'https://github.com/LeandroPacsiM/el-constructor-api' }
      ],
      tecnologias: [
        { nombre: 'React Native', color: '#61DBFB' },
        { nombre: 'Expo', color: '#AAAAAA' },
        { nombre: 'Java', color: '#ED8B00' },
        { nombre: 'Spring Boot', color: '#6DB33F' },
        { nombre: 'PostgreSQL', color: '#336791' },
        { nombre: 'Flyway', color: '#FB7185' }
      ],
      capturas: [
        { url: this.img('/screenshots/constructor-catalogo.svg'), descripcion: 'Maqueta del catálogo y de la confirmación de un pedido con su código de recojo.' },
        { url: this.img('/screenshots/constructor-staff.svg'), descripcion: 'Maqueta de las vistas de caja y recojos que utiliza el personal de tienda.' }
      ]
    },
    {
      titulo: 'Plataforma de Expediciones Turísticas',
      descripcion: 'Plataforma web de reservas para expediciones turísticas que permite a los usuarios explorar viajes, visualizar itinerarios y elegir fechas disponibles. Resuelve problemas comunes en la gestión de turismo como la falta de control de cupos y la sobreventa',
      slug: 'plataforma-expediciones',
      linkGithub: 'https://github.com/LeandroPacsiM/Herramientas-Seccion-Grupo-06-API/tree/feature/leandro-pacsi',
      linkDemo: 'https://herramientas-seccion-grupo-06.vercel.app/',
      tecnologias: [
        { nombre: 'Spring Boot', color: '#6DB33F' },
        { nombre: 'Spring Security', color: '#6DB33F' },
        { nombre: 'React', color: '#61DBFB' },
        { nombre: 'PostgreSQL', color: '#336791' },
        { nombre: 'Supabase', color: '#3ECF8E' },
        { nombre: 'Stripe', color: '#635BFF' },
        { nombre: 'Render', color: '#46E3B7' },
        { nombre: 'Vercel', color: '#AAAAAA' },
        { nombre: 'CI/CD', color: '#22C55E' }
      ],
      capturas: [
        { url: this.img('/screenshots/PaginaPrincipal.png'), descripcion: 'Página principal con hero y navegación del sistema' },
        { url: this.img('/screenshots/IniciarSesion.png'), descripcion: 'Formulario de inicio de sesión con autenticación de usuarios' },
        { url: this.img('/screenshots/Expediciones.png'), descripcion: 'Listado de expediciones turísticas disponibles para reservar' },
        { url: this.img('/screenshots/CatalogoDeExpediciones.png'), descripcion: 'Catálogo completo de expediciones con filtros de búsqueda' },
        { url: this.img('/screenshots/CrearExpedicion.png'), descripcion: 'Formulario para la creación de nuevas expediciones' },
        { url: this.img('/screenshots/DashboardAdmin.png'), descripcion: 'Dashboard de administración con métricas del sistema' },
        { url: this.img('/screenshots/DetallesDeExpedicionYCompraDeExpedicion.png'), descripcion: 'Detalle de expedición y flujo completo de compra' },
        { url: this.img('/screenshots/MisReservas.png'), descripcion: 'Panel de reservas del usuario con estado de cada una' }
      ]
    }
  ]);

  getProyectos() {
    return this.proyectos;
  }

  getProyectoBySlug(slug: string) {
    return this.proyectos().find(p => p.slug === slug) ?? null;
  }
}
