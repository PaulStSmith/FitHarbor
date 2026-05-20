import { Component, signal } from '@angular/core';

/**
 * Language codes supported by the landing page.
 */
type LanguageCode = 'en' | 'pt' | 'es';

/**
 * Describes one selectable landing page language.
 */
interface LanguageOption {
  /**
   * The internal language code used to find translated copy.
   */
  readonly code: LanguageCode;

  /**
   * The compact flag shown in the language switcher.
   */
  readonly flag: string;

  /**
   * The readable language name used for labels and tooltips.
   */
  readonly label: string;
}

/**
 * Describes a fitness club service promoted on the landing page.
 */
interface ClubService {
  /**
   * The display name for the service.
   */
  readonly title: string;

  /**
   * A short value statement shown with the service card.
   */
  readonly description: string;

  /**
   * The public asset path for the generated service image.
   */
  readonly imageUrl: string;

  /**
   * Accessible alternative text for the service image.
   */
  readonly imageAlt: string;
}

/**
 * Describes a compact membership benefit.
 */
interface Benefit {
  /**
   * The short benefit label.
   */
  readonly label: string;

  /**
   * Supporting copy that explains the benefit.
   */
  readonly detail: string;
}

/**
 * Describes the translated landing page content.
 */
interface LandingPageCopy {
  /**
   * Alternative text for the hero image.
   */
  readonly heroImageAlt: string;

  /**
   * Accessible label for the main navigation region.
   */
  readonly mainNavigationLabel: string;

  /**
   * Accessible label for the home link.
   */
  readonly homeLabel: string;

  /**
   * Accessible label for the section navigation links.
   */
  readonly sectionNavigationLabel: string;

  /**
   * Navigation link text for the services section.
   */
  readonly servicesNav: string;

  /**
   * Navigation link text for the pricing section.
   */
  readonly pricingNav: string;

  /**
   * Navigation link text for the visit section.
   */
  readonly visitNav: string;

  /**
   * Accessible label for the language switcher.
   */
  readonly languageSwitcherLabel: string;

  /**
   * Eyebrow text shown above the hero title.
   */
  readonly heroEyebrow: string;

  /**
   * Main hero lead text.
   */
  readonly heroLead: string;

  /**
   * Accessible label for the hero action group.
   */
  readonly heroActionsLabel: string;

  /**
   * Primary hero action text.
   */
  readonly viewPlansAction: string;

  /**
   * Secondary hero action text.
   */
  readonly exploreServicesAction: string;

  /**
   * Accessible label for the highlights band.
   */
  readonly highlightsLabel: string;

  /**
   * Label for the training zones stat.
   */
  readonly trainingZonesStat: string;

  /**
   * Label for the starter memberships stat.
   */
  readonly starterMembershipsStat: string;

  /**
   * Label for the weekly access stat.
   */
  readonly weeklyAccessStat: string;

  /**
   * Eyebrow text for the services section.
   */
  readonly servicesEyebrow: string;

  /**
   * Title for the services section.
   */
  readonly servicesTitle: string;

  /**
   * Lead copy for the services section.
   */
  readonly servicesLead: string;

  /**
   * Service card content for the current language.
   */
  readonly services: readonly ClubService[];

  /**
   * Eyebrow text for the pricing section.
   */
  readonly pricingEyebrow: string;

  /**
   * Title for the pricing section.
   */
  readonly pricingTitle: string;

  /**
   * Lead copy for the pricing section.
   */
  readonly pricingLead: string;

  /**
   * Accessible label for the starter price panel.
   */
  readonly starterPriceLabel: string;

  /**
   * Short starter plan label.
   */
  readonly starterPlan: string;

  /**
   * Period label for the starter price.
   */
  readonly perMonth: string;

  /**
   * Call-to-action text for booking a tour.
   */
  readonly bookTourAction: string;

  /**
   * Eyebrow text for the benefits section.
   */
  readonly benefitsEyebrow: string;

  /**
   * Title for the benefits section.
   */
  readonly benefitsTitle: string;

  /**
   * Benefit cards for the current language.
   */
  readonly benefits: readonly Benefit[];

  /**
   * Eyebrow text for the visit section.
   */
  readonly visitEyebrow: string;

  /**
   * Title for the visit section.
   */
  readonly visitTitle: string;

  /**
   * Lead copy for the visit section.
   */
  readonly visitLead: string;

  /**
   * Call-to-action text for scheduling a visit.
   */
  readonly scheduleVisitAction: string;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  /**
   * Language options shown in the header language switcher.
   */
  protected readonly languages: readonly LanguageOption[] = [
    { code: 'en', flag: '🇺🇸', label: 'English' },
    { code: 'pt', flag: '🇧🇷', label: 'Português' },
    { code: 'es', flag: '🇪🇸', label: 'Español' },
  ];

  /**
   * Current language selected by the visitor.
   */
  protected readonly selectedLanguage = signal<LanguageCode>('en');

  /**
   * Translated landing page copy keyed by supported language.
   */
  private readonly copyByLanguage: Record<LanguageCode, LandingPageCopy> = {
    en: {
      heroImageAlt: 'People training with coaches across a pool, gym, and martial arts studio.',
      mainNavigationLabel: 'Main navigation',
      homeLabel: 'Fit Harbor home',
      sectionNavigationLabel: 'Page sections',
      servicesNav: 'Services',
      pricingNav: 'Pricing',
      visitNav: 'Visit',
      languageSwitcherLabel: 'Choose language',
      heroEyebrow: 'New community fitness club',
      heroLead:
        'Swim, lift, kick, stretch, and move with friendly coaches in one affordable membership.',
      heroActionsLabel: 'Primary actions',
      viewPlansAction: 'View Plans',
      exploreServicesAction: 'Explore Services',
      highlightsLabel: 'Club highlights',
      trainingZonesStat: 'training zones',
      starterMembershipsStat: 'starter memberships',
      weeklyAccessStat: 'weekly access',
      servicesEyebrow: 'Everything under one roof',
      servicesTitle: 'Services for every pace',
      servicesLead:
        'Choose the way you like to train, then mix in another class whenever your routine needs fresh energy.',
      services: [
        {
          title: 'Swimming Lessons',
          description:
            'Small-group coaching for kids, adults, and first-time swimmers in a calm indoor pool.',
          imageUrl: '/assets/fitness/swimming-lessons.png',
          imageAlt: 'A swim instructor coaching students in an indoor pool.',
        },
        {
          title: 'Gym Training',
          description:
            'Modern strength and cardio equipment with friendly guidance included in every plan.',
          imageUrl: '/assets/fitness/gym-training.png',
          imageAlt: 'A trainer helping a member exercise on a modern gym floor.',
        },
        {
          title: 'Martial Arts',
          description:
            'Respectful classes for balance, confidence, and conditioning at every skill level.',
          imageUrl: '/assets/fitness/martial-arts.png',
          imageAlt: 'A martial arts instructor coaching students in a bright studio.',
        },
      ],
      pricingEyebrow: 'Affordable from day one',
      pricingTitle: 'Simple plans without luxury-club pricing',
      pricingLead:
        'Start with gym access, add lessons or classes when you need them, and keep the monthly cost predictable.',
      starterPriceLabel: 'Starter membership price',
      starterPlan: 'Starter',
      perMonth: 'per month',
      bookTourAction: 'Book a Tour',
      benefitsEyebrow: 'Built for real schedules',
      benefitsTitle: 'More support, less friction',
      benefits: [
        {
          label: 'No pressure',
          detail: 'Flexible monthly options and simple family add-ons.',
        },
        {
          label: 'All-day access',
          detail: 'Train before work, after school, or between errands.',
        },
        {
          label: 'Coach support',
          detail: 'Ask for help without booking an expensive private session.',
        },
      ],
      visitEyebrow: 'Opening memberships available',
      visitTitle: 'Come see the club this week',
      visitLead:
        'Tour the pool, try the gym floor, meet the coaches, and find the plan that fits your budget.',
      scheduleVisitAction: 'Schedule a Visit',
    },
    pt: {
      heroImageAlt:
        'Pessoas treinando com instrutores em uma piscina, academia e sala de artes marciais.',
      mainNavigationLabel: 'Navegação principal',
      homeLabel: 'Página inicial da Fit Harbor',
      sectionNavigationLabel: 'Seções da página',
      servicesNav: 'Serviços',
      pricingNav: 'Planos',
      visitNav: 'Visita',
      languageSwitcherLabel: 'Escolher idioma',
      heroEyebrow: 'Novo clube fitness comunitário',
      heroLead:
        'Nade, treine, lute, alongue e se mova com instrutores acolhedores em uma mensalidade acessível.',
      heroActionsLabel: 'Ações principais',
      viewPlansAction: 'Ver Planos',
      exploreServicesAction: 'Explorar Serviços',
      highlightsLabel: 'Destaques do clube',
      trainingZonesStat: 'áreas de treino',
      starterMembershipsStat: 'planos iniciais',
      weeklyAccessStat: 'acesso semanal',
      servicesEyebrow: 'Tudo no mesmo lugar',
      servicesTitle: 'Serviços para todos os ritmos',
      servicesLead:
        'Escolha como você gosta de treinar e combine outra aula quando sua rotina pedir uma energia nova.',
      services: [
        {
          title: 'Aulas de Natação',
          description:
            'Treino em pequenos grupos para crianças, adultos e iniciantes em uma piscina coberta tranquila.',
          imageUrl: '/assets/fitness/swimming-lessons.png',
          imageAlt: 'Instrutor de natação orientando alunos em uma piscina coberta.',
        },
        {
          title: 'Treino na Academia',
          description:
            'Equipamentos modernos de força e cardio com orientação amigável incluída em todos os planos.',
          imageUrl: '/assets/fitness/gym-training.png',
          imageAlt: 'Instrutor ajudando uma pessoa a se exercitar em uma academia moderna.',
        },
        {
          title: 'Artes Marciais',
          description:
            'Aulas respeitosas para equilíbrio, confiança e condicionamento em todos os níveis.',
          imageUrl: '/assets/fitness/martial-arts.png',
          imageAlt: 'Instrutor de artes marciais orientando alunos em um estúdio iluminado.',
        },
      ],
      pricingEyebrow: 'Acessível desde o primeiro dia',
      pricingTitle: 'Planos simples sem preço de clube de luxo',
      pricingLead:
        'Comece com acesso à academia, adicione aulas quando precisar e mantenha o custo mensal previsível.',
      starterPriceLabel: 'Preço do plano inicial',
      starterPlan: 'Inicial',
      perMonth: 'por mês',
      bookTourAction: 'Agendar Tour',
      benefitsEyebrow: 'Feito para agendas reais',
      benefitsTitle: 'Mais apoio, menos complicação',
      benefits: [
        {
          label: 'Sem pressão',
          detail: 'Opções mensais flexíveis e adicionais simples para a família.',
        },
        {
          label: 'Acesso diário',
          detail: 'Treine antes do trabalho, depois da escola ou entre compromissos.',
        },
        {
          label: 'Apoio do instrutor',
          detail: 'Peça ajuda sem marcar uma sessão particular cara.',
        },
      ],
      visitEyebrow: 'Matrículas de inauguração disponíveis',
      visitTitle: 'Venha conhecer o clube esta semana',
      visitLead:
        'Visite a piscina, experimente a academia, conheça os instrutores e encontre o plano que cabe no seu orçamento.',
      scheduleVisitAction: 'Agendar Visita',
    },
    es: {
      heroImageAlt:
        'Personas entrenando con instructores en una piscina, gimnasio y sala de artes marciales.',
      mainNavigationLabel: 'Navegación principal',
      homeLabel: 'Inicio de Fit Harbor',
      sectionNavigationLabel: 'Secciones de la página',
      servicesNav: 'Servicios',
      pricingNav: 'Precios',
      visitNav: 'Visita',
      languageSwitcherLabel: 'Elegir idioma',
      heroEyebrow: 'Nuevo club fitness comunitario',
      heroLead:
        'Nada, entrena, patea, estira y muévete con entrenadores cercanos en una membresía accesible.',
      heroActionsLabel: 'Acciones principales',
      viewPlansAction: 'Ver Planes',
      exploreServicesAction: 'Explorar Servicios',
      highlightsLabel: 'Aspectos destacados del club',
      trainingZonesStat: 'zonas de entrenamiento',
      starterMembershipsStat: 'membresías iniciales',
      weeklyAccessStat: 'acceso semanal',
      servicesEyebrow: 'Todo bajo un mismo techo',
      servicesTitle: 'Servicios para cada ritmo',
      servicesLead:
        'Elige cómo quieres entrenar y combina otra clase cuando tu rutina necesite energía nueva.',
      services: [
        {
          title: 'Clases de Natación',
          description:
            'Entrenamiento en grupos pequeños para niños, adultos y principiantes en una piscina cubierta tranquila.',
          imageUrl: '/assets/fitness/swimming-lessons.png',
          imageAlt: 'Instructor de natación guiando estudiantes en una piscina cubierta.',
        },
        {
          title: 'Entrenamiento de Gimnasio',
          description:
            'Equipos modernos de fuerza y cardio con orientación amable incluida en cada plan.',
          imageUrl: '/assets/fitness/gym-training.png',
          imageAlt: 'Entrenador ayudando a una persona a ejercitarse en un gimnasio moderno.',
        },
        {
          title: 'Artes Marciales',
          description:
            'Clases respetuosas para equilibrio, confianza y condición física en todos los niveles.',
          imageUrl: '/assets/fitness/martial-arts.png',
          imageAlt: 'Instructor de artes marciales guiando estudiantes en un estudio luminoso.',
        },
      ],
      pricingEyebrow: 'Accesible desde el primer día',
      pricingTitle: 'Planes simples sin precios de club de lujo',
      pricingLead:
        'Empieza con acceso al gimnasio, agrega clases cuando las necesites y mantén el costo mensual predecible.',
      starterPriceLabel: 'Precio de membresía inicial',
      starterPlan: 'Inicial',
      perMonth: 'al mes',
      bookTourAction: 'Reservar Tour',
      benefitsEyebrow: 'Pensado para horarios reales',
      benefitsTitle: 'Más apoyo, menos fricción',
      benefits: [
        {
          label: 'Sin presión',
          detail: 'Opciones mensuales flexibles y complementos familiares simples.',
        },
        {
          label: 'Acceso diario',
          detail: 'Entrena antes del trabajo, después de la escuela o entre recados.',
        },
        {
          label: 'Apoyo del coach',
          detail: 'Pide ayuda sin reservar una sesión privada costosa.',
        },
      ],
      visitEyebrow: 'Membresías de apertura disponibles',
      visitTitle: 'Ven a conocer el club esta semana',
      visitLead:
        'Recorre la piscina, prueba el gimnasio, conoce a los entrenadores y encuentra el plan que se ajuste a tu presupuesto.',
      scheduleVisitAction: 'Programar Visita',
    },
  };

  /**
   * Gets the translated copy for the currently selected language.
   *
   * @returns The landing page copy for the active language.
   */
  protected copy(): LandingPageCopy {
    return this.copyByLanguage[this.selectedLanguage()];
  }

  /**
   * Changes the active landing page language.
   *
   * @param language The language code selected by the visitor.
   */
  protected selectLanguage(language: LanguageCode): void {
    this.selectedLanguage.set(language);
  }
}
