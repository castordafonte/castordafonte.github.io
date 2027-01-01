// Contenido de las páginas de proyecto (ES y EN). Ejecutar `npm run build` tras editarlo.
module.exports = {
  waypoint: {
    version: '28.0.8.0',
    es: {
      title: 'Waypoint: asistentes de configuración para Business Central',
      description: 'Extensión AL gratuita para crear asistentes de Assisted Setup en Dynamics 365 Business Central sin código, generados con IA a partir de tu extensión.',
      h1: 'Asistentes de configuración para Business Central, sin código',
      intro: 'Waypoint es una extensión open source que crea asistentes de <strong>Assisted Setup</strong> a partir de datos. Tu asistente de programación con IA lee el código AL de una extensión, escribe el asistente y tú lo importas en Business Central.',
      shot: 'es/review.jpg', shotAlt: 'Ficha de un asistente de configuración de Waypoint en Business Central',
      sections: [
        ['Qué problema resuelve', '<p>En cada implantación acabas programando el mismo asistente NavigatePage, o entregando un cuestionario de configuración en Excel. Waypoint sustituye ambos por un único ejecutor que lee sus pasos de tablas de configuración: abre páginas, comprueba campos, muestra ayudas y aplica valores por defecto.</p>'],
        ['Cómo se genera un asistente con IA', '<ol><li>Elige la extensión instalada en <strong>Generar un asistente con IA</strong>.</li><li>Exporta la plantilla y las instrucciones y guárdalas en tu proyecto AL.</li><li>Pide a GitHub Copilot, Claude Code u otro asistente que siga las instrucciones.</li><li>Importa el JSON, revísalo y actívalo.</li></ol><p>Business Central no envía nada a ningún servicio de IA y la plantilla solo contiene metadatos, nunca registros de negocio.</p>'],
        ['Características', '<ul class="plain"><li>Comprobaciones de campos, textos de ayuda y valores por defecto que solo rellenan campos vacíos.</li><li>Funciona con páginas estándar, apps de AppSource y extensiones PTE, sin dependencias.</li><li>Exportación e importación en JSON entre entornos, validada antes de escribir datos.</li><li>Interfaz en español e inglés. Requiere Business Central 28 o posterior. Licencia MIT.</li></ul>']
      ],
      faq: [['¿Waypoint es gratis?', 'Sí. Es open source con licencia MIT.'], ['¿Necesita conectar Business Central con una IA?', 'No. La IA se usa en tu editor de código; Business Central solo exporta e importa ficheros.'], ['¿Cómo se instala?', 'Descarga el fichero .app y súbelo desde Gestión de extensiones, con la opción Cargar extensión.']]
    },
    en: {
      title: 'Waypoint: setup wizard builder for Business Central',
      description: 'Free AL extension to build Assisted Setup wizards in Dynamics 365 Business Central without code, generated with AI from your own extension.',
      h1: 'No-code setup wizards for Business Central',
      intro: 'Waypoint is an open-source extension that builds <strong>Assisted Setup</strong> wizards from data. Your AI coding assistant reads the AL source of an extension, writes the wizard and you import it into Business Central.',
      shot: 'review.jpg', shotAlt: 'A Waypoint setup wizard card in Business Central',
      sections: [
        ['The problem it solves', '<p>Every implementation ends with yet another NavigatePage wizard, or a Configuration Questionnaire in Excel. Waypoint replaces both with one generic runner that reads its steps from setup tables: it opens pages, checks fields, shows help texts and applies default values.</p>'],
        ['How to generate a wizard with AI', '<ol><li>Choose the installed extension in <strong>Generate with AI</strong>.</li><li>Export the template and the instructions into your AL project.</li><li>Ask GitHub Copilot, Claude Code or any coding assistant to follow them.</li><li>Import the JSON, review it and enable it.</li></ol><p>Business Central sends nothing to any AI service, and the template only holds metadata, never business records.</p>'],
        ['Features', '<ul class="plain"><li>Field checks, help texts and default values that only fill blank fields.</li><li>Works with standard pages, AppSource apps and per-tenant extensions, with no dependencies.</li><li>JSON export and import between environments, validated before any data is written.</li><li>English and Spanish interface. Requires Business Central 28 or later. MIT license.</li></ul>']
      ],
      faq: [['Is Waypoint free?', 'Yes. It is open source under the MIT license.'], ['Does Business Central need to connect to an AI service?', 'No. The AI runs in your code editor; Business Central only exports and imports files.'], ['How do I install it?', 'Download the .app file and add it from Extension Management with Upload Extension.']]
    }
  },
  showroom: {
    version: '28.0.11.0',
    es: {
      title: 'Showroom: datos de demo con IA para Business Central',
      description: 'Extensión AL gratuita que genera datos de demo en Dynamics 365 Business Central para cualquier extensión, con o sin IA, sin escribir código.',
      h1: 'Datos de demo con IA para cualquier extensión de Business Central',
      intro: 'Showroom es una extensión open source que rellena las tablas de cualquier extensión con datos de demo. Tu asistente de programación con IA lee el código AL, escribe datos con sentido para el negocio y tú los importas.',
      shot: 'es/result.jpg', shotAlt: 'Datos de demo generados por Showroom en Business Central',
      sections: [
        ['Qué problema resuelve', '<p>Business Central solo trae datos de demo para la aplicación estándar. Para tus extensiones toca teclear registros, programar un codeunit de datos de prueba que tirarás después o mantener paquetes de configuración.</p>'],
        ['Cómo se generan los datos con IA', '<ol><li>Crea un showroom y elige la extensión instalada.</li><li>Describe el caso de negocio y cuántos registros quieres por tabla.</li><li>Exporta la plantilla y las instrucciones y pide a tu asistente de IA que las siga sobre el proyecto AL.</li><li>Importa el JSON en un sandbox o empresa de pruebas.</li></ol><p>También puedes generar los datos directamente en Business Central, sin IA.</p>'],
        ['Características', '<ul class="plain"><li>Lee tablas y campos de los metadatos: tipos, longitudes, claves y relaciones.</li><li>Reglas por campo y pistas para la IA, como «matrículas españolas».</li><li>Completa relaciones que faltan y no duplica registros al reimportar.</li><li>Interfaz en español e inglés. Requiere Business Central 28 o posterior. Licencia MIT.</li></ul>']
      ],
      faq: [['¿Showroom es gratis?', 'Sí. Es open source con licencia MIT.'], ['¿Se puede usar en producción?', 'Está pensado para sandbox y empresas de prueba: no borra los registros que crea.'], ['¿Cómo se instala?', 'Descarga el fichero .app y súbelo desde Gestión de extensiones, con la opción Cargar extensión.']]
    },
    en: {
      title: 'Showroom: AI demo data generator for Business Central',
      description: 'Free AL extension that generates demo data in Dynamics 365 Business Central for any extension, with or without AI, without writing code.',
      h1: 'AI demo data for any Business Central extension',
      intro: 'Showroom is an open-source extension that fills the tables of any extension with demo data. Your AI coding assistant reads the AL source, writes data that makes sense for the business and you import it.',
      shot: 'result.jpg', shotAlt: 'Demo data generated by Showroom in Business Central',
      sections: [
        ['The problem it solves', '<p>Business Central only ships demo data for the standard application. For your own extensions you type records by hand, write a throwaway test-data codeunit or maintain configuration packages.</p>'],
        ['How to generate data with AI', '<ol><li>Create a showroom and choose the installed extension.</li><li>Describe the business scenario and how many records you want per table.</li><li>Export the template and the instructions and ask your AI assistant to follow them on the AL project.</li><li>Import the JSON into a sandbox or test company.</li></ol><p>You can also generate the data directly in Business Central, without AI.</p>'],
        ['Features', '<ul class="plain"><li>Reads tables and fields from metadata: types, lengths, keys and relations.</li><li>Per-field rules and hints for the AI, such as "Spanish car plates".</li><li>Fills missing relations and never duplicates records on re-import.</li><li>English and Spanish interface. Requires Business Central 28 or later. MIT license.</li></ul>']
      ],
      faq: [['Is Showroom free?', 'Yes. It is open source under the MIT license.'], ['Can I use it in production?', 'It is meant for sandboxes and test companies: it does not delete the records it creates.'], ['How do I install it?', 'Download the .app file and add it from Extension Management with Upload Extension.']]
    }
  },
  dojo: {
    version: '28.0.8.0',
    repo: 'bc-dojo-training',
    es: {
      title: 'Dojo: entrenamiento práctico dentro de Business Central',
      description: 'Extensión AL gratuita para aprender Dynamics 365 Business Central haciendo: ejercicios con documentos reales, comprobados en tus tablas, con puntos y cinturones.',
      h1: 'Aprende Business Central haciéndolo',
      intro: 'Dojo es una extensión open source que convierte Business Central en un campo de entrenamiento. Cada ejercicio es una tarea real: la haces en tu sandbox y el Dojo comprueba el resultado en las tablas.',
      shot: 'es/exercise-list.jpg', shotAlt: 'Lista de ejercicios del Dojo en Business Central',
      sections: [
        ['Qué problema resuelve', '<p>La formación en Business Central suele quedarse en vídeos y teoría, y nadie comprueba si el usuario sabe hacer la tarea en el sistema. El Dojo pide hacerla de verdad y revisa los movimientos y documentos que han quedado registrados.</p>'],
        ['Cómo se entrena', '<ol><li>Elige un ejercicio de la lista o continúa el entrenamiento.</li><li>Lee el enunciado y, si lo necesitas, la lección de Microsoft Learn enlazada.</li><li>Haz la tarea en las páginas estándar de Business Central.</li><li>Pulsa <strong>Comprobar mi trabajo</strong> y suma puntos para el siguiente cinturón.</li></ol>'],
        ['Características', '<ul class="plain"><li>19 ejercicios y 570 puntos: datos maestros, ventas, compras, cobros, pagos, conciliación, dimensiones, grupos contables, IVA y cierre.</li><li>Solo cuenta lo creado o modificado después de empezar el ejercicio.</li><li>No envía nada fuera de Business Central.</li><li>Interfaz en español e inglés. Requiere Business Central 28 o posterior. Licencia MIT.</li></ul>']
      ],
      faq: [['¿Dojo es gratis?', 'Sí. Es open source con licencia MIT.'], ['¿Se puede usar en producción?', 'Úsalo en un sandbox o en una empresa de demostración: los ejercicios registran documentos reales.'], ['¿Cómo se instala?', 'Descarga el fichero .app, súbelo desde Gestión de extensiones, asigna el conjunto de permisos DOJ Dojo y ejecuta Configurar el Dojo.']]
    },
    en: {
      title: 'Dojo: hands-on training inside Business Central',
      description: 'Free AL extension to learn Dynamics 365 Business Central by doing: exercises with real documents, checked in your tables, with points and belts.',
      h1: 'Learn Business Central by doing it',
      intro: 'Dojo is an open-source extension that turns Business Central into a training ground. Each exercise is a real task: you do it in your sandbox and the Dojo checks the result in the tables.',
      shot: 'exercise-list.jpg', shotAlt: 'Dojo exercise list in Business Central',
      sections: [
        ['The problem it solves', '<p>Business Central training often stops at videos and theory, and nobody checks whether the user can actually do the task in the system. The Dojo asks you to do it and reviews the entries and documents it left behind.</p>'],
        ['How to train', '<ol><li>Pick an exercise from the list or continue your training.</li><li>Read the statement and, if you need it, the linked Microsoft Learn lesson.</li><li>Do the task on the standard Business Central pages.</li><li>Choose <strong>Check My Work</strong> and earn points towards the next belt.</li></ol>'],
        ['Features', '<ul class="plain"><li>19 exercises and 570 points: master data, sales, purchases, payments, bank reconciliation, dimensions, posting groups, VAT and year-end closing.</li><li>Only what you create or change after starting the exercise counts.</li><li>Nothing is sent outside Business Central.</li><li>English and Spanish interface. Requires Business Central 28 or later. MIT license.</li></ul>']
      ],
      faq: [['Is Dojo free?', 'Yes. It is open source under the MIT license.'], ['Can I use it in production?', 'Use a sandbox or a demo company: the exercises post real documents.'], ['How do I install it?', 'Download the .app file, add it from Extension Management, assign the DOJ Dojo permission set and run Set Up the Dojo.']]
    }
  }
};
