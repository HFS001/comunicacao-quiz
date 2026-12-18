// Each question: q = Portuguese, fa = Persian, o = [[pt, fa], ...], a = index of correct option
const SUBJECT = { id: "comunicacao", title: "Comunicação e Relações Interpessoais", fa: "ارتباطات و روابط بین‌فردی", icon: "💬" };
const QUESTIONS = [
  { q: "Qual destas é uma barreira à comunicação eficaz entre motorista e cliente?", fa: "کدام یک از این‌ها مانعی برای ارتباط مؤثر بین راننده و مشتری است؟", o: [
    ["Escuta ativa.", "گوش دادن فعال."],
    ["Falta de empatia.", "نداشتن همدلی."],
    ["Comunicação clara.", "ارتباط واضح."],
    ["Adaptação ao estilo do cliente.", "سازگاری با سبک مشتری."]], a: 1 },
  { q: "No processo de comunicação, qual é o papel do emissor?", fa: "در فرایند ارتباط، نقش فرستنده چیست؟", o: [
    ["Decodificar a mensagem.", "رمزگشایی پیام."],
    ["Enviar feedback.", "ارسال بازخورد."],
    ["Codificar e transmitir a mensagem.", "رمزگذاری و انتقال پیام."],
    ["Receber a mensagem.", "دریافت پیام."]], a: 2 },
  { q: "Qual é o tipo de comunicação que não envolve o uso da palavra?", fa: "کدام نوع ارتباط شامل استفاده از کلمات نمی‌شود؟", o: [
    ["Comunicação verbal.", "ارتباط کلامی."],
    ["Comunicação escrita.", "ارتباط نوشتاری."],
    ["Comunicação não-verbal.", "ارتباط غیرکلامی."],
    ["Comunicação formal.", "ارتباط رسمی."]], a: 2 },
  { q: "Qual é o papel do recetor no processo de comunicação?", fa: "نقش گیرنده در فرایند ارتباط چیست؟", o: [
    ["Codificar a mensagem.", "رمزگذاری پیام."],
    ["Enviar a mensagem ao emissor.", "ارسال پیام به فرستنده."],
    ["Receber e descodificar a mensagem.", "دریافت و رمزگشایی پیام."],
    ["Garantir que o emissor entenda o feedback.", "اطمینان از اینکه فرستنده بازخورد را می‌فهمد."]], a: 2 },
  { q: "Qual das opções abaixo define o conceito de comunicação assertiva?", fa: "کدام گزینه مفهوم ارتباط قاطعانه (جرأت‌مندانه) را تعریف می‌کند؟", o: [
    ["Evitar conflitos a todo custo.", "اجتناب از درگیری به هر قیمتی."],
    ["Expressar opiniões com clareza e respeito.", "بیان نظرات با وضوح و احترام."],
    ["Concordar sempre com os outros.", "همیشه با دیگران موافقت کردن."],
    ["Usar linguagem formal em todas as situações.", "استفاده از زبان رسمی در همه موقعیت‌ها."]], a: 1 },
  { q: "Qual é a principal característica de um cliente do tipo \"controlador\"?", fa: "ویژگی اصلی مشتری از نوع «کنترل‌گر» چیست؟", o: [
    ["Gosta de ser ouvido e consultado em decisões.", "دوست دارد شنیده شود و در تصمیم‌ها با او مشورت شود."],
    ["Deseja informações detalhadas e precisas.", "اطلاعات دقیق و جزئی می‌خواهد."],
    ["É direto e orientado para resultados.", "رُک و نتیجه‌گرا است."],
    ["Valoriza a empatia e o apoio emocional.", "به همدلی و حمایت عاطفی اهمیت می‌دهد."]], a: 2 },
  { q: "Quais são os elementos fundamentais do processo de comunicação?", fa: "عناصر اساسی فرایند ارتباط کدام‌اند؟", o: [
    ["Emissor, recetor, mensagem, canal e feedback.", "فرستنده، گیرنده، پیام، کانال و بازخورد."],
    ["Receptor, canal, código e barulho.", "گیرنده، کانال، رمز و نویز."],
    ["Código, canal, feedback e contexto.", "رمز، کانال، بازخورد و زمینه."],
    ["Mensagem, código, canal e tradução.", "پیام، رمز، کانال و ترجمه."]], a: 0 },
  { q: "Qual é a função principal da escuta ativa na comunicação com o cliente?", fa: "کارکرد اصلی گوش دادن فعال در ارتباط با مشتری چیست؟", o: [
    ["Ouvir sem responder.", "گوش دادن بدون پاسخ دادن."],
    ["Demonstrar empatia e compreender o cliente.", "نشان دادن همدلی و درک مشتری."],
    ["Interromper para acelerar o diálogo.", "قطع کردن صحبت برای سریع‌تر کردن گفتگو."],
    ["Concentrar-se apenas no que é dito verbalmente.", "تمرکز فقط بر آنچه به صورت کلامی گفته می‌شود."]], a: 1 },
  { q: "O que caracteriza um cliente do tipo \"indeciso\" na interação com o motorista?", fa: "مشتری از نوع «مردد» در تعامل با راننده چه ویژگی‌ای دارد؟", o: [
    ["Tomada de decisões rápidas e diretas.", "تصمیم‌گیری سریع و مستقیم."],
    ["Necessidade de informações detalhadas e apoio para tomar decisões.", "نیاز به اطلاعات دقیق و کمک برای تصمیم‌گیری."],
    ["Desejo por evitar comunicação com o motorista.", "تمایل به اجتناب از ارتباط با راننده."],
    ["Tendência a reclamar frequentemente sobre o serviço.", "تمایل به شکایت مکرر از خدمات."]], a: 1 },
  { q: "Como identificar um cliente insatisfeito durante uma viagem?", fa: "چگونه یک مشتری ناراضی را در طول سفر تشخیص دهیم؟", o: [
    ["Comunicação aberta e positiva com o motorista.", "ارتباط باز و مثبت با راننده."],
    ["Respostas curtas e tom de voz frio.", "پاسخ‌های کوتاه و لحن سرد."],
    ["Solicitações frequentes de informações adicionais.", "درخواست‌های مکرر برای اطلاعات بیشتر."],
    ["Comentários elogiosos sobre o serviço.", "نظرات تحسین‌آمیز درباره خدمات."]], a: 1 },
  { q: "O que caracteriza um comportamento assertivo durante conflitos com clientes?", fa: "رفتار قاطعانه در هنگام درگیری با مشتری چه ویژگی‌ای دارد؟", o: [
    ["Responder com calma e clareza, mantendo o respeito.", "پاسخ دادن با آرامش و وضوح، همراه با حفظ احترام."],
    ["Impor a sua opinião sem escutar o cliente.", "تحمیل نظر خود بدون گوش دادن به مشتری."],
    ["Ignorar o conflito e prosseguir com a viagem.", "نادیده گرفتن درگیری و ادامه سفر."]], a: 0 },
  { q: "Qual é a melhor forma de lidar com clientes que fazem solicitações fora das regras do serviço?", fa: "بهترین راه برخورد با مشتریانی که درخواست‌هایی خارج از قوانین خدمات دارند چیست؟", o: [
    ["Atender às solicitações para evitar conflitos.", "انجام درخواست‌ها برای جلوگیری از درگیری."],
    ["Recusar educadamente e explicar as regras do serviço.", "رد کردن مؤدبانه و توضیح قوانین خدمات."],
    ["Ignorar o cliente e continuar a viagem.", "نادیده گرفتن مشتری و ادامه سفر."],
    ["Reportar imediatamente às autoridades competentes.", "گزارش فوری به مقامات مسئول."]], a: 1 },
  { q: "O que caracteriza um cliente do tipo \"impaciente\"?", fa: "مشتری از نوع «بی‌حوصله» چه ویژگی‌ای دارد؟", o: [
    ["Necessidade de explicações detalhadas.", "نیاز به توضیحات مفصل."],
    ["Desejo de completar a viagem no menor tempo possível.", "تمایل به تمام کردن سفر در کوتاه‌ترین زمان ممکن."],
    ["Paciência por um atendimento mais emocional.", "صبر برای خدماتی عاطفی‌تر."],
    ["Tendência a evitar qualquer tipo de interação.", "تمایل به اجتناب از هر نوع تعامل."]], a: 1 },
  { q: "Como agir ao perceber que outro condutor está visivelmente descontrolado emocionalmente?", fa: "وقتی متوجه می‌شوید راننده دیگری آشکارا از نظر عاطفی کنترل خود را از دست داده، چه باید کرد؟", o: [
    ["Manter distância e evitar confronto.", "حفظ فاصله و اجتناب از درگیری."],
    ["Responder de forma assertiva para se defender.", "پاسخ قاطعانه برای دفاع از خود."],
    ["Buzinar continuamente para alertá-lo.", "بوق زدن مداوم برای هشدار به او."],
    ["Aumentar a velocidade para ultrapassá-lo.", "افزایش سرعت برای سبقت گرفتن از او."]], a: 0 },
  { q: "Qual é o papel do feedback no processo de comunicação entre motorista e cliente?", fa: "نقش بازخورد در فرایند ارتباط بین راننده و مشتری چیست؟", o: [
    ["Garantir que o cliente aceite todas as regras.", "اطمینان از اینکه مشتری همه قوانین را می‌پذیرد."],
    ["Confirmar que a mensagem foi recebida e compreendida.", "تأیید اینکه پیام دریافت و درک شده است."],
    ["Impor a opinião do motorista.", "تحمیل نظر راننده."],
    ["Encerrar a conversa de forma abrupta.", "پایان دادن ناگهانی به گفتگو."]], a: 1 },
  { q: "Como lidar com distrações internas, como passageiros conversando?", fa: "چگونه با حواس‌پرتی‌های داخلی، مثل صحبت کردن مسافران، برخورد کنیم؟", o: [
    ["Pedir silêncio completo durante a viagem.", "درخواست سکوت کامل در طول سفر."],
    ["Ignorar as conversas e focar na condução.", "نادیده گرفتن گفتگوها و تمرکز بر رانندگی."],
    ["Manter atenção ao trânsito e interagir sem comprometer a segurança.", "حفظ توجه به ترافیک و تعامل بدون به خطر انداختن ایمنی."],
    ["Reduzir a velocidade e ouvir atentamente.", "کم کردن سرعت و گوش دادن با دقت."]], a: 2 },
  { q: "O que caracteriza um cliente do tipo \"reservado\"?", fa: "مشتری از نوع «کم‌حرف / تودار» چه ویژگی‌ای دارد؟", o: [
    ["Gosta de conversar bastante durante a viagem.", "دوست دارد در طول سفر زیاد صحبت کند."],
    ["Manter silêncio e pouca interação.", "سکوت و تعامل کم."],
    ["Requer informações detalhadas sobre o percurso.", "اطلاعات دقیق درباره مسیر می‌خواهد."],
    ["Frequentemente discorda das sugestões do motorista.", "اغلب با پیشنهادهای راننده مخالفت می‌کند."]], a: 1 },
  { q: "O que caracteriza um cliente que aprecia a comunicação empática?", fa: "مشتری‌ای که ارتباط همدلانه را دوست دارد چه ویژگی‌ای دارد؟", o: [
    ["Interesse em detalhes técnicos do percurso.", "علاقه به جزئیات فنی مسیر."],
    ["Foco em soluções rápidas e diretas.", "تمرکز بر راه‌حل‌های سریع و مستقیم."],
    ["Desejo por interações amigáveis e atentas às suas necessidades.", "تمایل به تعاملات دوستانه و توجه به نیازهایش."],
    ["Tendência a evitar qualquer tipo de conversa.", "تمایل به اجتناب از هر نوع گفتگو."]], a: 2 },
  { q: "O que caracteriza uma comunicação eficaz entre motorista e cliente?", fa: "ارتباط مؤثر بین راننده و مشتری چه ویژگی‌ای دارد؟", o: [
    ["Impor regras sem explicações.", "تحمیل قوانین بدون توضیح."],
    ["Escutar ativamente e responder com clareza.", "گوش دادن فعال و پاسخ دادن با وضوح."],
    ["Evitar contato visual durante a conversa.", "اجتناب از تماس چشمی در طول گفتگو."],
    ["Interromper o cliente para finalizar rápido.", "قطع کردن حرف مشتری برای تمام کردن سریع."]], a: 1 },
  { q: "Como lidar com um cliente que expressa insatisfação durante a viagem?", fa: "چگونه با مشتری‌ای که در طول سفر نارضایتی خود را بیان می‌کند برخورد کنیم؟", o: [
    ["Ignorar os comentários e prosseguir normalmente.", "نادیده گرفتن نظرات و ادامه دادن به طور عادی."],
    ["Ouvir as preocupações e oferecer uma solução razoável.", "شنیدن نگرانی‌ها و ارائه یک راه‌حل منطقی."],
    ["Solicitar que o cliente reporte formalmente o problema.", "درخواست از مشتری برای گزارش رسمی مشکل."],
    ["Alterar imediatamente a rota para agradar o cliente.", "تغییر فوری مسیر برای راضی کردن مشتری."]], a: 1 },
  { q: "Como lidar com clientes que apresentam comportamento agressivo?", fa: "چگونه با مشتریانی که رفتار پرخاشگرانه دارند برخورد کنیم؟", o: [
    ["Confrontá-los diretamente para resolver a situação.", "رویارویی مستقیم با آن‌ها برای حل موقعیت."],
    ["Responder com calma e informar sobre as regras do serviço.", "پاسخ دادن با آرامش و اطلاع‌رسانی درباره قوانین خدمات."],
    ["Ignorar o comportamento e continuar a viagem.", "نادیده گرفتن رفتار و ادامه سفر."],
    ["Pedir que saiam imediatamente do veículo.", "درخواست خروج فوری از خودرو."]], a: 1 },
  { q: "O que caracteriza um cliente que exige uma condução segura e confortável?", fa: "مشتری‌ای که رانندگی ایمن و راحت می‌خواهد چه ویژگی‌ای دارد؟", o: [
    ["Altas velocidades e ultrapassagens frequentes.", "سرعت بالا و سبقت‌های مکرر."],
    ["Gosta de trajetos planejados e conduzidos com suavidade.", "مسیرهای برنامه‌ریزی‌شده و رانندگی نرم را دوست دارد."],
    ["Solicita mudanças de rota constantes.", "مدام درخواست تغییر مسیر می‌کند."],
    ["Insiste em conduzir o veículo no lugar do motorista.", "اصرار دارد به جای راننده رانندگی کند."]], a: 1 },
  { q: "Como lidar com um cliente que solicita uma rota mais rápida, mas desconhecida pelo motorista?", fa: "چگونه با مشتری‌ای برخورد کنیم که مسیری سریع‌تر ولی ناآشنا برای راننده درخواست می‌کند؟", o: [
    ["Recusar a solicitação e seguir a rota planejada.", "رد درخواست و ادامه مسیر برنامه‌ریزی‌شده."],
    ["Confirmar com o cliente os detalhes da rota antes de aceitá-la.", "تأیید جزئیات مسیر با مشتری قبل از پذیرفتن آن."],
    ["Ignorar a solicitação e usar o GPS do veículo.", "نادیده گرفتن درخواست و استفاده از GPS خودرو."],
    ["Aumentar a velocidade para compensar o tempo.", "افزایش سرعت برای جبران زمان."]], a: 1 },
  { q: "O que caracteriza um cliente do tipo \"detalhista\"?", fa: "مشتری از نوع «جزئی‌نگر» چه ویژگی‌ای دارد؟", o: [
    ["Pede explicações claras e bem fundamentadas.", "توضیحات واضح و مستدل می‌خواهد."],
    ["Tende a ser indiferente à comunicação.", "نسبت به ارتباط بی‌تفاوت است."],
    ["Solicita trajetos alternativos sem justificativa.", "بدون دلیل مسیرهای جایگزین درخواست می‌کند."],
    ["Requer interações emocionais durante a viagem.", "در طول سفر به تعاملات عاطفی نیاز دارد."]], a: 0 },
  { q: "Como lidar com clientes que solicitam paragens frequentes?", fa: "چگونه با مشتریانی که توقف‌های مکرر درخواست می‌کنند برخورد کنیم؟", o: [
    ["Recusar todas as solicitações para cumprir o horário.", "رد همه درخواست‌ها برای رعایت زمان‌بندی."],
    ["Explicar as regras do serviço e avaliar a viabilidade das paragens.", "توضیح قوانین خدمات و بررسی امکان‌پذیری توقف‌ها."],
    ["Atender a todas as paragens solicitadas, independentemente do tempo.", "انجام همه توقف‌های درخواستی، بدون توجه به زمان."],
    ["Cobrar taxas adicionais sem avisar o cliente.", "گرفتن هزینه اضافی بدون اطلاع مشتری."]], a: 1 },
  { q: "O que caracteriza um cliente que valoriza a pontualidade?", fa: "مشتری‌ای که به وقت‌شناسی اهمیت می‌دهد چه ویژگی‌ای دارد؟", o: [
    ["Desejo de percursos mais curtos, mesmo que com trânsito intenso.", "تمایل به مسیرهای کوتاه‌تر، حتی با ترافیک سنگین."],
    ["Gosta de planejar a viagem com antecedência e seguir horários rígidos.", "دوست دارد سفر را از قبل برنامه‌ریزی کند و زمان‌بندی دقیق را رعایت کند."],
    ["Solicita mudanças frequentes no itinerário.", "تغییرات مکرر در برنامه سفر درخواست می‌کند."],
    ["Dá prioridade ao conforto em vez do tempo.", "راحتی را بر زمان ترجیح می‌دهد."]], a: 1 },
  { q: "Como lidar com um cliente que faz críticas ao trajeto escolhido?", fa: "چگونه با مشتری‌ای که از مسیر انتخاب‌شده انتقاد می‌کند برخورد کنیم؟", o: [
    ["Ignorar as críticas e continuar o trajeto.", "نادیده گرفتن انتقادها و ادامه مسیر."],
    ["Ouvir as preocupações e explicar as razões da escolha do trajeto.", "شنیدن نگرانی‌ها و توضیح دلایل انتخاب مسیر."],
    ["Encerrar a viagem imediatamente.", "پایان دادن فوری به سفر."],
    ["Mudar o trajeto sem consultar o cliente.", "تغییر مسیر بدون مشورت با مشتری."]], a: 1 },
  { q: "O que fazer ao perceber que outro condutor está a conduzir de forma agressiva?", fa: "وقتی متوجه می‌شوید راننده دیگری پرخاشگرانه رانندگی می‌کند، چه باید کرد؟", o: [
    ["Confrontá-lo para pedir que reduza a agressividade.", "رویارویی با او و درخواست کم کردن پرخاشگری."],
    ["Manter distância e evitar contato visual ou disputas.", "حفظ فاصله و اجتناب از تماس چشمی یا رقابت."],
    ["Ultrapassá-lo imediatamente para evitar problemas.", "سبقت گرفتن فوری از او برای جلوگیری از مشکل."],
    ["Buzinar continuamente para alertá-lo.", "بوق زدن مداوم برای هشدار به او."]], a: 1 },
  { q: "Como lidar com clientes que solicitam alterações frequentes no trajeto?", fa: "چگونه با مشتریانی که تغییرات مکرر در مسیر درخواست می‌کنند برخورد کنیم؟", o: [
    ["Ignorar os pedidos e seguir o trajeto inicial.", "نادیده گرفتن درخواست‌ها و ادامه مسیر اولیه."],
    ["Ouvir as solicitações e avaliar a viabilidade das mudanças.", "شنیدن درخواست‌ها و بررسی امکان‌پذیری تغییرات."],
    ["Cobrar taxas adicionais sem informar previamente.", "گرفتن هزینه اضافی بدون اطلاع قبلی."],
    ["Recusar todas as alterações para manter o horário.", "رد همه تغییرات برای حفظ زمان‌بندی."]], a: 1 },
  { q: "O que caracteriza uma boa comunicação com o cliente?", fa: "ارتباط خوب با مشتری چه ویژگی‌ای دارد؟", o: [
    ["Evitar interação verbal para focar na condução.", "اجتناب از تعامل کلامی برای تمرکز بر رانندگی."],
    ["Escutar ativamente e responder com clareza e respeito.", "گوش دادن فعال و پاسخ دادن با وضوح و احترام."],
    ["Fazer perguntas sem permitir que o cliente responda.", "پرسیدن سؤال بدون اجازه پاسخ به مشتری."],
    ["Usar termos técnicos para demonstrar conhecimento.", "استفاده از اصطلاحات فنی برای نشان دادن دانش."]], a: 1 },
  { q: "Uma das qualidades de uma boa pergunta é:", fa: "یکی از ویژگی‌های یک سؤال خوب این است:", o: [
    ["Clara", "واضح"],
    ["Complexa", "پیچیده"],
    ["Fechada", "بسته"]], a: 0 },
  { q: "Como reagir a uma reclamação?", fa: "چگونه به یک شکایت واکنش نشان دهیم؟", o: [
    ["Devo enfrentar o cliente e dizer que está errado", "باید با مشتری مقابله کنم و بگویم اشتباه می‌کند"],
    ["Ignorar", "نادیده گرفتن"],
    ["Aceitar e evoluir com a crítica", "پذیرفتن و پیشرفت کردن با انتقاد"]], a: 2 },
  { q: "Porque é importante comunicar?", fa: "چرا ارتباط برقرار کردن مهم است؟", o: [
    ["Não é importante, basta saber conduzir e saber trabalhar com a plataforma", "مهم نیست، کافی است رانندگی و کار با پلتفرم را بلد باشیم"],
    ["A relação que temos com os outros depende da nossa habilidade na comunicação", "رابطه‌ای که با دیگران داریم به مهارت ارتباطی ما بستگی دارد"],
    ["A relação que temos com os outros depende da nossa habilidade na comunicação e existem problemas interativos que são consequência de uma má comunicação", "رابطه‌ای که با دیگران داریم به مهارت ارتباطی ما بستگی دارد و مشکلاتی در تعامل وجود دارد که نتیجه ارتباط ضعیف است"]], a: 2 },
  { q: "Quais os componentes da inteligência emocional?", fa: "اجزای هوش هیجانی کدام‌اند؟", o: [
    ["Autoconhecimento", "خودشناسی"],
    ["Autocontrolo", "خودکنترلی"],
    ["Auto motivação", "خودانگیزشی"],
    ["Empatia", "همدلی"],
    ["Sociabilidade", "مهارت اجتماعی"],
    ["Todas as respostas referidas", "همه پاسخ‌های ذکرشده"]], a: 5 },
  { q: "Como é que o stress pode ser gerado?", fa: "استرس چگونه می‌تواند ایجاد شود؟", o: [
    ["Fontes internas e externas", "منابع درونی و بیرونی"],
    ["Fontes internas", "منابع درونی"],
    ["Fontes externas", "منابع بیرونی"]], a: 0 },
  { q: "Selecione a resposta certa: Quando estou numa situação de conflito devo:", fa: "پاسخ درست را انتخاب کنید: وقتی در موقعیت درگیری هستم باید:", o: [
    ["Evitá-lo, mudando de assunto por exemplo", "از آن اجتناب کنم، مثلاً با عوض کردن موضوع"],
    ["Desativá-lo", "آن را خنثی (آرام) کنم"],
    ["Enfrentá-lo de forma agressiva", "به شکل پرخاشگرانه با آن روبرو شوم"]], a: 1 },
  { q: "Os conflitos podem ser Conflitos Intrapessoais, interpessoais e organizacionais", fa: "درگیری‌ها می‌توانند درون‌فردی، بین‌فردی و سازمانی باشند", o: [
    ["Verdadeiro", "درست"],
    ["Falso, são só conflitos pessoais", "نادرست، فقط درگیری‌های شخصی هستند"]], a: 0 },
  { q: "Quais são os tipos de atitudes de Comunicação de Porter?", fa: "انواع نگرش‌های ارتباطی پورتر کدام‌اند؟", o: [
    ["Atitude de avaliação", "نگرش ارزیابی"],
    ["Atitude de orientação", "نگرش راهنمایی"],
    ["Atitude de apoio", "نگرش حمایت"],
    ["Atitude de interpretação", "نگرش تفسیر"],
    ["Atitude de exploração", "نگرش کاوش (پرسش‌گری)"],
    ["Atitude de compreensão", "نگرش درک (فهم)"],
    ["Todas as respostas referidas", "همه پاسخ‌های ذکرشده"]], a: 6 },
  { q: "Para avaliar o estado de consciência da vítima, deve:", fa: "برای ارزیابی سطح هوشیاری مصدوم، باید:", o: [
    ["Abanar a vítima com força, de forma a garantir que se estiver a dormir acorda", "مصدوم را محکم تکان دهید تا اگر خواب است بیدار شود"],
    ["Dar alguns estalos na cara da vítima, de forma a garantir que se estiver a dormir acorda", "چند سیلی به صورت مصدوم بزنید تا اگر خواب است بیدار شود"],
    ["Abanar a vítima suavemente e perguntar em voz alta: \"Sente-se bem?\"", "مصدوم را به آرامی تکان دهید و با صدای بلند بپرسید: «حالتان خوب است؟»"],
    ["Acordar a vítima e dar-lhe um copo de água com açúcar", "مصدوم را بیدار کنید و یک لیوان آب قند به او بدهید"]], a: 2 },
  { q: "O que é uma boa pergunta?", fa: "سؤال خوب چیست؟", o: [
    ["Pergunta breve, confusa, não relevante e fechada", "سؤال کوتاه، مبهم، نامربوط و بسته"],
    ["Pergunta longa, clara, relevante e aberta", "سؤال طولانی، واضح، مرتبط و باز"],
    ["Pergunta breve, clara, relevante e aberta", "سؤال کوتاه، واضح، مرتبط و باز"]], a: 2 },
  { q: "O que é a Fonética da linguística?", fa: "آواشناسی (فونتیک) در زبان‌شناسی چیست؟", o: [
    ["Disciplina que estuda as propriedades físicas dos sons da fala", "رشته‌ای که ویژگی‌های فیزیکی صداهای گفتار را مطالعه می‌کند"],
    ["Disciplina que estuda o som", "رشته‌ای که صدا را مطالعه می‌کند"],
    ["Disciplina que estuda a fala", "رشته‌ای که گفتار را مطالعه می‌کند"]], a: 0 },
  { q: "A reformulação serve para resumir o que o interlocutor acabou de dizer e confirmar se a mensagem foi bem percebida pela pessoa.", fa: "بازگویی (reformulação) برای خلاصه کردن آنچه طرف مقابل گفته و تأیید اینکه پیام درست فهمیده شده، به کار می‌رود.", o: [
    ["Verdadeiro", "درست"],
    ["Falso, a reformulação é quando reformulamos o que foi dito pelo interlocutor à nossa maneira e passando outra mensagem", "نادرست، بازگویی یعنی گفته‌های طرف مقابل را به روش خودمان بیان کنیم و پیام دیگری منتقل کنیم"]], a: 0 },
  { q: "Como devo reagir aos comentários que me são feitos?", fa: "چگونه باید به نظراتی که درباره من گفته می‌شود واکنش نشان دهم؟", o: [
    ["Devo ouvir e reagir mal", "باید گوش بدهم و واکنش بد نشان دهم"],
    ["Devo ouvir e ficar indiferente", "باید گوش بدهم و بی‌تفاوت بمانم"],
    ["Devo ouvir e usar como aprendizagem", "باید گوش بدهم و از آن برای یادگیری استفاده کنم"]], a: 2 },
  { q: "Tipos de respostas ao stress:", fa: "انواع واکنش‌ها به استرس:", o: [
    ["Fisiológicas", "فیزیولوژیکی (جسمی)"],
    ["Psicológicas", "روانی"],
    ["Comportamentais", "رفتاری"],
    ["Todas as respostas referidas", "همه پاسخ‌های ذکرشده"]], a: 3 },
  { q: "Neste tipo de profissão temos só exigências a nível das competências técnicas?", fa: "آیا در این نوع حرفه فقط الزامات مربوط به مهارت‌های فنی وجود دارد؟", o: [
    ["Verdadeiro, só tenho de ter as competências técnicas necessárias", "درست، فقط باید مهارت‌های فنی لازم را داشته باشم"],
    ["Verdadeiro", "درست"],
    ["Falso", "نادرست"],
    ["Falso. Neste tipo de profissão as exigências não são só ao nível das competências técnicas. Abrange o desenvolvimento pessoal e social, psicologia comportamental e formação cívica.", "نادرست. در این حرفه الزامات فقط در سطح مهارت‌های فنی نیست؛ رشد فردی و اجتماعی، روان‌شناسی رفتاری و آموزش شهروندی را هم در بر می‌گیرد."]], a: 3 },
  { q: "Como comunicamos de maneira não verbal?", fa: "چگونه به صورت غیرکلامی ارتباط برقرار می‌کنیم؟", o: [
    ["Movimento dos olhos", "حرکت چشم‌ها"],
    ["Expressão facial", "حالت چهره"],
    ["Movimentos da cabeça", "حرکات سر"],
    ["Comportamentos não-verbais da voz", "رفتارهای غیرکلامی صدا (لحن، بلندی)"],
    ["Postura e movimentos do corpo", "وضعیت و حرکات بدن"],
    ["A aparência", "ظاهر"],
    ["Todas as respostas referidas", "همه پاسخ‌های ذکرشده"]], a: 6 },
  { q: "Quais os tipos de comunicação que existem?", fa: "چه انواعی از ارتباط وجود دارد؟", o: [
    ["Verbal e Não verbal", "کلامی و غیرکلامی"],
    ["Verbal", "کلامی"],
    ["Não verbal", "غیرکلامی"]], a: 0 }
];
