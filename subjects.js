// Subjects shown on the home page. To activate one: add data/<id>.js, create <id>/index.html, set active: true and count.
const SUBJECTS = [
  { id: "oficial", title: "Perguntas Oficiais IMT", fa: "سؤالات رسمی آزمون IMT", icon: "🏛️", count: 293, active: true, featured: true },
  { id: "comunicacao", title: "Comunicação e Relações Interpessoais", fa: "ارتباطات و روابط بین‌فردی", icon: "💬", count: 47, active: true },
  { id: "normas", title: "Normas Legais de Condução", fa: "مقررات قانونی رانندگی", icon: "🚦", count: 75, active: true },
  { id: "regulamentacao", title: "Regulamentação da atividade", fa: "مقررات فعالیت (TVDE)", icon: "📋", count: 47, active: true },
  { id: "tecnicas", title: "Técnicas de Condução", fa: "فنون رانندگی", icon: "🚗", count: 60, active: true },
  { id: "socorros", title: "Primeiros Socorros", fa: "کمک‌های اولیه", icon: "🩹", count: 73, active: true },
];
