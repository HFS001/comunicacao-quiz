// Each question: q = Portuguese, fa = Persian, o = [[pt, fa], ...], a = index of correct option
const SUBJECT = { id: "normas", title: "Normas Legais de Condução", fa: "مقررات قانونی رانندگی", icon: "🚦" };
const QUESTIONS = [
  { q: "Qual é a idade mínima para obter uma carta de condução da categoria B em Portugal?", fa: "حداقل سن برای گرفتن گواهینامه رانندگی دسته B در پرتغال چقدر است؟", o: [
    ["16 anos", "۱۶ سال"], ["18 anos", "۱۸ سال"], ["21 anos", "۲۱ سال"], ["25 anos", "۲۵ سال"]], a: 1 },
  { q: "Quais são as condições para a revalidação da carta de condução da categoria B a partir dos 50 anos?", fa: "شرایط تمدید گواهینامه دسته B از ۵۰ سالگی به بعد چیست؟", o: [
    ["Apenas requerimento administrativo.", "فقط درخواست اداری."],
    ["Atestado médico e relatório de avaliação psicológica.", "گواهی پزشکی و گزارش ارزیابی روان‌شناختی."],
    ["Relatório psicológico apenas.", "فقط گزارش روان‌شناختی."],
    ["Nenhum requisito adicional.", "هیچ الزام اضافه‌ای ندارد."]], a: 1 },
  { q: "Qual é a penalização para condução sob efeito de álcool em Portugal, com uma TAS superior a 0,5 g/L?", fa: "جریمه رانندگی تحت تأثیر الکل در پرتغال، با میزان الکل خون (TAS) بیش از ۰٫۵ گرم در لیتر چیست؟", o: [
    ["Multa e inibição de conduzir.", "جریمه نقدی و محرومیت از رانندگی."],
    ["Apenas uma advertência.", "فقط یک اخطار."],
    ["Apreensão do veículo.", "توقیف خودرو."],
    ["Multa e suspensão da carta por 10 anos.", "جریمه و تعلیق گواهینامه به مدت ۱۰ سال."]], a: 0 },
  { q: "Durante a condução em uma rotunda, qual a regra geral de prioridade?", fa: "هنگام رانندگی در میدان (فلکه)، قاعده کلی حق تقدم چیست؟", o: [
    ["Veículos que entram na rotunda têm prioridade.", "خودروهایی که وارد میدان می‌شوند حق تقدم دارند."],
    ["Veículos que já circulam na rotunda têm prioridade.", "خودروهایی که در حال حرکت در میدان هستند حق تقدم دارند."],
    ["Veículos maiores têm prioridade.", "خودروهای بزرگ‌تر حق تقدم دارند."],
    ["Não há regras definidas de prioridade.", "هیچ قاعده مشخصی برای حق تقدم وجود ندارد."]], a: 1 },
  { q: "Qual é a ação correta ao identificar um veículo de emergência com sirene ligada?", fa: "اقدام درست هنگام دیدن خودروی امدادی با آژیر روشن چیست؟", o: [
    ["Continuar na mesma velocidade e trajetória.", "ادامه با همان سرعت و مسیر."],
    ["Reduzir a velocidade e parar caso necessário para permitir passagem.", "کاهش سرعت و در صورت لزوم توقف برای باز کردن راه."],
    ["Ultrapassar o veículo de emergência para não obstruir.", "سبقت گرفتن از خودروی امدادی تا مانع آن نشوید."],
    ["Aumentar a velocidade para seguir o veículo de emergência.", "افزایش سرعت برای دنبال کردن خودروی امدادی."]], a: 1 },
  { q: "Durante uma ultrapassagem, qual é a distância mínima lateral a ser mantida ao ultrapassar um ciclista?", fa: "هنگام سبقت از دوچرخه‌سوار، حداقل فاصله جانبی که باید حفظ شود چقدر است؟", o: [
    ["0,5 metros", "۰٫۵ متر"], ["1 metro", "۱ متر"], ["1,5 metros", "۱٫۵ متر"], ["2 metros", "۲ متر"]], a: 2 },
  { q: "Qual a principal recomendação para ultrapassagens em vias rápidas?", fa: "توصیه اصلی برای سبقت در جاده‌های سریع‌السیر چیست؟", o: [
    ["Realizar a ultrapassagem pela direita.", "سبقت از سمت راست."],
    ["Garantir que a manobra pode ser completada com segurança.", "اطمینان از اینکه مانور با ایمنی کامل انجام می‌شود."],
    ["Reduzir a velocidade antes de ultrapassar.", "کاهش سرعت قبل از سبقت."],
    ["Sinalizar apenas ao final da ultrapassagem.", "راهنما زدن فقط در پایان سبقت."]], a: 1 },
  { q: "Qual a atitude correta ao conduzir próximo a escolas em horários de entrada ou saída?", fa: "رفتار درست هنگام رانندگی نزدیک مدارس در ساعات ورود یا خروج دانش‌آموزان چیست؟", o: [
    ["Reduzir a velocidade e estar atento à travessia de pedestres.", "کاهش سرعت و توجه به عبور عابران پیاده."],
    ["Acelerar para passar rapidamente pela área.", "گاز دادن برای عبور سریع از منطقه."],
    ["Ignorar as sinalizações específicas para escolas.", "نادیده گرفتن تابلوهای مخصوص مدرسه."],
    ["Utilizar apenas o farol alto para melhorar a visibilidade.", "استفاده فقط از نور بالا برای دید بهتر."]], a: 0 },
  { q: "Em cruzamentos com semáforos intermitentes, o que deve ser feito?", fa: "در تقاطع‌هایی با چراغ راهنمایی چشمک‌زن چه باید کرد؟", o: [
    ["Seguir em frente sem parar.", "مستقیم رفتن بدون توقف."],
    ["Parar e ceder passagem a quem estiver à direita.", "توقف و دادن حق تقدم به خودروی سمت راست."],
    ["Acelerar para evitar colisões.", "گاز دادن برای جلوگیری از تصادف."],
    ["Confiar que os outros veículos pararão.", "اعتماد به اینکه خودروهای دیگر می‌ایستند."]], a: 1 },
  { q: "Qual é a penalidade para não uso do cinto de segurança?", fa: "جریمه نبستن کمربند ایمنی چیست؟", o: [
    ["Advertência verbal.", "اخطار شفاهی."],
    ["Multa e perda de pontos na carta de condução.", "جریمه نقدی و کسر امتیاز از گواهینامه."],
    ["Suspensão imediata da carta de condução.", "تعلیق فوری گواهینامه."],
    ["Apenas uma multa simbólica.", "فقط یک جریمه نمادین."]], a: 1 },
  { q: "Qual é a atitude correta ao aproximar-se de uma passadeira com peões?", fa: "رفتار درست هنگام نزدیک شدن به خط عابر پیاده‌ای که عابر روی آن است چیست؟", o: [
    ["Reduzir a velocidade e parar, se necessário.", "کاهش سرعت و توقف در صورت لزوم."],
    ["Aumentar a velocidade para passar rapidamente.", "افزایش سرعت برای عبور سریع."],
    ["Buzinar para alertar os pedestres.", "بوق زدن برای هشدار به عابران."],
    ["Continuar a conduzir sem reduzir a velocidade.", "ادامه رانندگی بدون کاهش سرعت."]], a: 0 },
  { q: "Qual é a prática mais segura ao realizar uma ultrapassagem?", fa: "ایمن‌ترین روش هنگام سبقت چیست؟", o: [
    ["Acelerar sem sinalizar para surpreender outros veículos.", "گاز دادن بدون راهنما برای غافلگیر کردن دیگران."],
    ["Certificar-se de que há espaço suficiente e sinalizar a manobra.", "اطمینان از وجود فضای کافی و راهنما زدن برای مانور."],
    ["Executar a manobra lentamente para evitar riscos.", "انجام آهسته مانور برای جلوگیری از خطر."],
    ["Contar com a colaboração do veículo ultrapassado.", "حساب کردن روی همکاری خودرویی که از آن سبقت می‌گیرید."]], a: 1 },
  { q: "Qual é o procedimento correto ao transportar crianças em veículos?", fa: "روش درست حمل کودکان در خودرو چیست؟", o: [
    ["Permitir que a criança sente no banco da frente sem cinto.", "اجازه دادن به کودک برای نشستن در صندلی جلو بدون کمربند."],
    ["Usar sistemas de retenção adequados à idade e peso.", "استفاده از سیستم‌های نگهدارنده مناسب سن و وزن."],
    ["Manter a criança em pé durante trajetos curtos.", "ایستاده نگه داشتن کودک در مسیرهای کوتاه."],
    ["Garantir que a criança use o cinto de segurança adulto.", "اطمینان از اینکه کودک از کمربند ایمنی بزرگسالان استفاده می‌کند."]], a: 1 },
  { q: "Qual é a atitude correta ao ser ultrapassado por outro veículo?", fa: "رفتار درست وقتی خودروی دیگری از شما سبقت می‌گیرد چیست؟", o: [
    ["Aumentar a velocidade para dificultar a ultrapassagem.", "افزایش سرعت برای سخت کردن سبقت."],
    ["Manter a velocidade e manter-se na faixa de rodagem.", "حفظ سرعت و ماندن در خط خود."],
    ["Mudar de faixa imediatamente.", "تغییر فوری خط."],
    ["Acionar os faróis altos para alertar o outro condutor.", "روشن کردن نور بالا برای هشدار به راننده دیگر."]], a: 1 },
  { q: "Como agir ao aproximar-se de uma rotunda com tráfego intenso?", fa: "هنگام نزدیک شدن به میدانی با ترافیک سنگین چه باید کرد؟", o: [
    ["Entrar na rotunda rapidamente para não atrasar outros veículos.", "ورود سریع به میدان تا دیگران معطل نشوند."],
    ["Esperar que o tráfego na rotunda tenha espaço suficiente antes de entrar.", "صبر کردن تا در میدان فضای کافی ایجاد شود و بعد وارد شدن."],
    ["Parar no meio da entrada para avaliar o fluxo.", "توقف وسط ورودی برای ارزیابی جریان ترافیک."],
    ["Buzinar para alertar outros condutores sobre a sua entrada.", "بوق زدن برای اعلام ورود به رانندگان دیگر."]], a: 1 },
  { q: "Qual é o risco de ignorar os limites de velocidade em áreas urbanas?", fa: "خطر نادیده گرفتن محدودیت سرعت در مناطق شهری چیست؟", o: [
    ["Maior eficiência no consumo de combustível.", "مصرف سوخت بهینه‌تر."],
    ["Redução do tempo de viagem.", "کاهش زمان سفر."],
    ["Aumento do risco de acidentes e atropelamentos.", "افزایش خطر تصادف و زیر گرفتن عابران."],
    ["Multas mais baixas em comparação às autoestradas.", "جریمه‌های کمتر در مقایسه با آزادراه‌ها."]], a: 2 },
  { q: "Qual é a atitude correta ao conduzir próximo a ciclistas em vias urbanas?", fa: "رفتار درست هنگام رانندگی نزدیک دوچرخه‌سواران در خیابان‌های شهری چیست؟", o: [
    ["Ultrapassar rapidamente sem manter distância.", "سبقت سریع بدون حفظ فاصله."],
    ["Manter uma distância lateral mínima de 1,5 metros.", "حفظ حداقل فاصله جانبی ۱٫۵ متر."],
    ["Buzinar para alertar o ciclista.", "بوق زدن برای هشدار به دوچرخه‌سوار."],
    ["Acompanhar o ciclista até ele mudar de faixa.", "پشت سر دوچرخه‌سوار ماندن تا تغییر خط دهد."]], a: 1 },
  { q: "O que fazer ao deparar-se com uma zona de obras na via?", fa: "هنگام رسیدن به منطقه عملیات راه‌سازی (کارگاه) در جاده چه باید کرد؟", o: [
    ["Manter a velocidade habitual para evitar atrasos.", "حفظ سرعت معمول برای جلوگیری از تأخیر."],
    ["Reduzir a velocidade e respeitar as sinalizações temporárias.", "کاهش سرعت و رعایت تابلوهای موقت."],
    ["Ultrapassar os veículos lentos imediatamente.", "سبقت فوری از خودروهای کند."],
    ["Ignorar as sinalizações, se não houver trabalhadores visíveis.", "نادیده گرفتن تابلوها اگر کارگری دیده نمی‌شود."]], a: 1 },
  { q: "Qual é a prioridade em cruzamentos com sinalização intermitente?", fa: "حق تقدم در تقاطع‌هایی با چراغ چشمک‌زن چگونه است؟", o: [
    ["Veículos maiores têm prioridade.", "خودروهای بزرگ‌تر حق تقدم دارند."],
    ["Pedestres sempre têm prioridade.", "عابران پیاده همیشه حق تقدم دارند."],
    ["Aplicar a regra da prioridade à direita.", "اعمال قاعده حق تقدم با سمت راست."],
    ["Veículos mais rápidos têm prioridade.", "خودروهای سریع‌تر حق تقدم دارند."]], a: 2 },
  { q: "Qual é o procedimento correto ao fazer uma mudança de faixa?", fa: "روش درست برای تغییر خط چیست؟", o: [
    ["Sinalizar a intenção apenas ao iniciar a manobra.", "راهنما زدن فقط هنگام شروع مانور."],
    ["Observar os espelhos, sinalizar e verificar ângulos mortos.", "نگاه به آینه‌ها، راهنما زدن و بررسی نقاط کور."],
    ["Aumentar a velocidade sem sinalizar.", "افزایش سرعت بدون راهنما."],
    ["Mudar de faixa rapidamente para evitar obstruções.", "تغییر سریع خط برای جلوگیری از مانع شدن."]], a: 1 },
  { q: "Qual é a distância mínima lateral ao ultrapassar um peão na via?", fa: "حداقل فاصله جانبی هنگام عبور از کنار عابر پیاده در جاده چقدر است؟", o: [
    ["0,5 metros", "۰٫۵ متر"], ["1 metro", "۱ متر"], ["1,5 metros", "۱٫۵ متر"], ["2 metros", "۲ متر"]], a: 2 },
  { q: "O que deve ser feito ao se aproximar de uma escola no horário de entrada ou saída?", fa: "هنگام نزدیک شدن به مدرسه در ساعت ورود یا خروج چه باید کرد؟", o: [
    ["Reduzir a velocidade e observar pedestres na via.", "کاهش سرعت و توجه به عابران در جاده."],
    ["Aumentar a velocidade para evitar congestionamentos.", "افزایش سرعت برای جلوگیری از ترافیک."],
    ["Usar os faróis altos para alertar os pedestres.", "استفاده از نور بالا برای هشدار به عابران."],
    ["Buzinar para apressar a travessia.", "بوق زدن برای عجله دادن به عابران."]], a: 0 },
  { q: "Qual é a atitude correta ao conduzir próximo de áreas com muitos peões?", fa: "رفتار درست هنگام رانندگی نزدیک مناطق پرعابر چیست؟", o: [
    ["Reduzir a velocidade e estar preparado para parar.", "کاهش سرعت و آمادگی برای توقف."],
    ["Buzinar constantemente para alertar os pedestres.", "بوق زدن مداوم برای هشدار به عابران."],
    ["Manter a velocidade constante para não causar atrasos.", "حفظ سرعت ثابت برای ایجاد نکردن تأخیر."],
    ["Confiar que os pedestres respeitarão as faixas.", "اعتماد به اینکه عابران خط عابر را رعایت می‌کنند."]], a: 0 },
  { q: "Em vias rápidas, qual é a regra básica para utilização das faixas de rodagem?", fa: "در جاده‌های سریع‌السیر، قاعده اصلی استفاده از خطوط چیست؟", o: [
    ["Utilizar sempre a faixa da direita, exceto para ultrapassagens.", "همیشه از خط سمت راست استفاده کنید، مگر برای سبقت."],
    ["Conduzir continuamente na faixa do meio.", "رانندگی مداوم در خط وسط."],
    ["Utilizar a faixa da esquerda independentemente da velocidade.", "استفاده از خط چپ بدون توجه به سرعت."],
    ["Trocar de faixa constantemente para evitar tráfego.", "تغییر مداوم خط برای فرار از ترافیک."]], a: 0 },
  { q: "Em cruzamentos sem sinalização, quem tem a prioridade?", fa: "در تقاطع‌های بدون علامت، حق تقدم با کیست؟", o: [
    ["O veículo que vier pela esquerda.", "خودرویی که از سمت چپ می‌آید."],
    ["O veículo que já estiver no cruzamento.", "خودرویی که از قبل در تقاطع است."],
    ["O veículo que vier pela direita.", "خودرویی که از سمت راست می‌آید."],
    ["O veículo maior.", "خودروی بزرگ‌تر."]], a: 2 },
  { q: "Qual é a atitude correta ao estacionar em aclives?", fa: "رفتار درست هنگام پارک کردن در سربالایی چیست؟", o: [
    ["Deixar o veículo em ponto morto.", "گذاشتن خودرو در دنده خلاص."],
    ["Virar as rodas para o meio da via.", "چرخاندن چرخ‌ها به سمت وسط جاده."],
    ["Virar as rodas para a calçada e acionar o travão de mão.", "چرخاندن چرخ‌ها به سمت پیاده‌رو و کشیدن ترمز دستی."],
    ["Não acionar o travão de mão para evitar desgaste.", "نکشیدن ترمز دستی برای جلوگیری از فرسودگی."]], a: 2 },
  { q: "Qual é o procedimento correto ao se deparar com peões a atravessarem fora da passadeira?", fa: "وقتی عابرانی خارج از خط عابر پیاده از خیابان عبور می‌کنند، روش درست چیست؟", o: [
    ["Reduzir a velocidade e ceder passagem.", "کاهش سرعت و دادن حق عبور."],
    ["Continuar sem reduzir a velocidade.", "ادامه دادن بدون کاهش سرعت."],
    ["Acelerar para evitar atrasos.", "گاز دادن برای جلوگیری از تأخیر."]], a: 0 },
  { q: "Qual é a atitude correta ao transportar crianças em veículos?", fa: "رفتار درست هنگام حمل کودکان در خودرو چیست؟", o: [
    ["Permitir que se sentem no banco dianteiro sem cinto.", "اجازه نشستن در صندلی جلو بدون کمربند."],
    ["Usar cadeirinhas ou assentos apropriados à idade e peso.", "استفاده از صندلی کودک یا صندلی مناسب سن و وزن."],
    ["Transportar as crianças no colo de um adulto.", "حمل کودک در آغوش یک بزرگسال."],
    ["Manter as crianças de pé durante trajetos curtos.", "ایستاده نگه داشتن کودکان در مسیرهای کوتاه."]], a: 1 },
  { q: "Qual é a prioridade ao conduzir em cruzamentos com semáforos inoperantes?", fa: "حق تقدم در تقاطع‌هایی که چراغ راهنمایی آن‌ها کار نمی‌کند چگونه است؟", o: [
    ["Sempre parar e dar prioridade aos pedestres.", "همیشه توقف و دادن حق تقدم به عابران."],
    ["Aplicar a regra da prioridade à direita.", "اعمال قاعده حق تقدم با سمت راست."],
    ["Atravessar rapidamente para evitar confusões.", "عبور سریع برای جلوگیری از سردرگمی."],
    ["Confiar que outros condutores darão passagem.", "اعتماد به اینکه رانندگان دیگر راه می‌دهند."]], a: 1 },
  { q: "Em caso de colisão leve sem vítimas, qual é a conduta correta?", fa: "در تصادف جزئی بدون مصدوم، رفتار درست چیست؟", o: [
    ["Permanecer no local obstruindo o trânsito até a chegada das autoridades.", "ماندن در محل و بستن مسیر تا رسیدن پلیس."],
    ["Remover os veículos da via se possível e trocar informações com o outro condutor.", "در صورت امکان خارج کردن خودروها از جاده و تبادل اطلاعات با راننده دیگر."],
    ["Deixar o local sem trocar informações para evitar atrasos.", "ترک محل بدون تبادل اطلاعات برای جلوگیری از تأخیر."],
    ["Apenas fotografar o local do acidente e prosseguir viagem.", "فقط عکس گرفتن از محل تصادف و ادامه سفر."]], a: 1 },
  { q: "Qual é a prioridade ao abordar uma rotunda?", fa: "هنگام نزدیک شدن به میدان، حق تقدم با کیست؟", o: [
    ["Os veículos que entram na rotunda têm prioridade.", "خودروهایی که وارد میدان می‌شوند حق تقدم دارند."],
    ["Os veículos que já circulam na rotunda têm prioridade.", "خودروهایی که در میدان در حال حرکت هستند حق تقدم دارند."],
    ["Sempre dar passagem a veículos maiores.", "همیشه به خودروهای بزرگ‌تر راه دهید."],
    ["Não há regras definidas para rotundas.", "قاعده مشخصی برای میدان‌ها وجود ندارد."]], a: 1 },
  { q: "Como agir ao ultrapassar um ciclista em vias urbanas?", fa: "هنگام سبقت از دوچرخه‌سوار در خیابان‌های شهری چه باید کرد؟", o: [
    ["Manter uma distância mínima de 1,5 metros e reduzir a velocidade.", "حفظ حداقل فاصله ۱٫۵ متر و کاهش سرعت."],
    ["Ultrapassar rapidamente para evitar colisões.", "سبقت سریع برای جلوگیری از برخورد."],
    ["Buzinar para alertá-lo antes da ultrapassagem.", "بوق زدن برای هشدار قبل از سبقت."],
    ["Acompanhar o ciclista até que ele saia da via.", "پشت سر دوچرخه‌سوار ماندن تا از جاده خارج شود."]], a: 0 },
  { q: "Qual é a conduta adequada ao perceber uma fila de trânsito numa autoestrada?", fa: "رفتار مناسب هنگام دیدن صف ترافیک در آزادراه چیست؟", o: [
    ["Ultrapassar pela direita para economizar tempo.", "سبقت از راست برای صرفه‌جویی در زمان."],
    ["Manter a calma, reduzir a velocidade e respeitar a fila.", "حفظ آرامش، کاهش سرعت و رعایت صف."],
    ["Buzinar continuamente para acelerar o fluxo.", "بوق زدن مداوم برای سریع‌تر شدن ترافیک."],
    ["Mudar de faixa constantemente para avançar mais rápido.", "تغییر مداوم خط برای جلو رفتن سریع‌تر."]], a: 1 },
  { q: "Qual é a recomendação ao conduzir em áreas com obras na via?", fa: "توصیه هنگام رانندگی در مناطقی که عملیات راه‌سازی در جریان است چیست؟", o: [
    ["Aumentar a velocidade para sair rapidamente da área.", "افزایش سرعت برای خروج سریع از منطقه."],
    ["Respeitar a sinalização e reduzir a velocidade.", "رعایت علائم و کاهش سرعت."],
    ["Ultrapassar veículos lentos mesmo em faixas proibidas.", "سبقت از خودروهای کند حتی در خطوط ممنوع."],
    ["Ignorar a sinalização caso não veja trabalhadores presentes.", "نادیده گرفتن علائم اگر کارگری نمی‌بینید."]], a: 1 },
  { q: "Qual o limite de velocidade para um automóvel ligeiro de passageiros em autoestrada?", fa: "حد سرعت خودروی سواری سبک در آزادراه چقدر است؟", o: [
    ["130", "۱۳۰ کیلومتر بر ساعت"], ["120", "۱۲۰ کیلومتر بر ساعت"], ["100", "۱۰۰ کیلومتر بر ساعت"]], a: 1 },
  { q: "Ao circular numa autoestrada, devo saber que:", fa: "هنگام رانندگی در آزادراه باید بدانم که:", o: [
    ["A manobra de marcha atrás é proibida e é uma contraordenação leve sancionada com coima.", "دنده عقب رفتن ممنوع است و یک تخلف سبک با جریمه نقدی است."],
    ["Se efetuar a manobra de marcha atrás posso ficar inibido de conduzir pelo período de dois meses a dois anos.", "اگر دنده عقب بروم، ممکن است از دو ماه تا دو سال از رانندگی محروم شوم."],
    ["Se efetuar a manobra de marcha atrás posso ficar inibido de conduzir pelo período de um mês a um ano.", "اگر دنده عقب بروم، ممکن است از یک ماه تا یک سال از رانندگی محروم شوم."]], a: 1 },
  { q: "A condução de veículo sob a influência de substâncias psicotrópicas pode ser sancionada com pena de prisão. Concorda com esta afirmação?", fa: "رانندگی تحت تأثیر مواد روان‌گردان می‌تواند مجازات زندان داشته باشد. آیا با این جمله موافقید؟", o: [
    ["Não, o condutor fica apenas inibido de conduzir.", "خیر، راننده فقط از رانندگی محروم می‌شود."],
    ["Sim, mas apenas se perturbarem a aptidão física do condutor.", "بله، ولی فقط اگر توانایی جسمی راننده را مختل کند."],
    ["Sim, o condutor pode ser sancionado com pena de prisão até um ano.", "بله، راننده می‌تواند تا یک سال زندانی شود."]], a: 2 },
  { q: "A não utilização do cinto de segurança por passageiros menores, é uma infração da responsabilidade:", fa: "نبستن کمربند ایمنی توسط مسافران زیر سن قانونی، تخلفی است به مسئولیت:", o: [
    ["Do condutor, só no caso de ser progenitor dos passageiros.", "راننده، فقط اگر والد مسافران باشد."],
    ["Do condutor.", "راننده."],
    ["Do proprietário do veículo.", "مالک خودرو."]], a: 1 },
  { q: "As designações EURO 1, EURO 2, EURO 3 e EURO 4 referem-se a normas que devem ser respeitadas relativamente a?", fa: "عناوین EURO 1، EURO 2، EURO 3 و EURO 4 به استانداردهایی اشاره دارند که درباره چه چیزی باید رعایت شوند؟", o: [
    ["Financiamentos e incentivos à aquisição de veículos", "تأمین مالی و مشوق‌های خرید خودرو"],
    ["Sistemas de travagem dos veículos", "سیستم‌های ترمز خودرو"],
    ["Controle metrológico dos tacógrafos", "کنترل اندازه‌شناسی تاکوگراف‌ها"],
    ["Limites do nível sonoro e emissão de gases e partículas poluentes dos veículos", "حد مجاز صدا و انتشار گازها و ذرات آلاینده خودروها"]], a: 3 },
  { q: "Os pneus de veículos ligeiros devem ter um relevo mínimo de 1,6 mm e os pesados um relevo mínimo de 1 mm.", fa: "لاستیک خودروهای سبک باید حداقل ۱٫۶ میلی‌متر و خودروهای سنگین حداقل ۱ میلی‌متر عمق آج داشته باشند.", o: [
    ["Verdadeiro", "درست"], ["Falso", "نادرست"]], a: 0 },
  { q: "O agente que fiscaliza o trânsito tem competência para verificar o estado de conservação do veículo?", fa: "آیا مأمور کنترل ترافیک صلاحیت بررسی وضعیت فنی و نگهداری خودرو را دارد؟", o: [
    ["Não, porque apenas deve verificar a documentação.", "خیر، چون فقط باید مدارک را بررسی کند."],
    ["Não.", "خیر."],
    ["Sim.", "بله."]], a: 2 },
  { q: "O Registo Criminal:", fa: "گواهی سوء پیشینه (سابقه کیفری):", o: [
    ["Contém os antecedentes criminais dos cidadãos de forma a permitir o respetivo conhecimento, nos termos legais, ou a atestar a ausência de antecedentes criminais.", "سوابق کیفری شهروندان را دربر دارد تا طبق قانون از آن آگاهی حاصل شود یا نبودِ سابقه کیفری تأیید شود."],
    ["Contém somente os antecedentes criminais dos cidadãos praticados nos últimos 10 anos.", "فقط سوابق کیفری ۱۰ سال اخیر شهروندان را دربر دارد."],
    ["Contém somente os antecedentes criminais dos cidadãos que já foram detidos pelo menos duas vezes.", "فقط سوابق کیفری شهروندانی را دارد که حداقل دو بار بازداشت شده‌اند."]], a: 0 },
  { q: "É proibido parar ou estacionar:", fa: "توقف یا پارک کردن ممنوع است:", o: [
    ["Em lugares com boa visibilidade.", "در مکان‌هایی با دید خوب."],
    ["Em parques.", "در پارکینگ‌ها."],
    ["Nas rotundas.", "در میدان‌ها."]], a: 2 },
  { q: "Todas as cadeiras para crianças devem ser homologadas segundo a norma europeia (R44/01).", fa: "همه صندلی‌های کودک باید طبق استاندارد اروپایی (R44/01) تأیید شده باشند.", o: [
    ["Verdadeiro", "درست"], ["Falso", "نادرست"]], a: 1 },
  { q: "A categoria C na carta de condução habilita o condutor a conduzir:", fa: "دسته C در گواهینامه، به راننده اجازه رانندگی با چه وسیله‌ای را می‌دهد؟", o: [
    ["Quadriciclos pesados.", "چهارچرخه‌های سنگین."],
    ["Automóveis ligeiros.", "خودروهای سبک."],
    ["Automóveis pesados de mercadorias.", "خودروهای سنگین باربری."]], a: 2 },
  { q: "Qual é a função principal da sinalização rodoviária?", fa: "کارکرد اصلی علائم راهنمایی و رانندگی چیست؟", o: [
    ["Embelezar as vias", "زیبا کردن جاده‌ها"],
    ["Informar, regular e orientar o trânsito", "اطلاع‌رسانی، تنظیم و هدایت ترافیک"],
    ["Substituir as regras do Código da Estrada", "جایگزین کردن قوانین راهنمایی و رانندگی"],
    ["Controlar apenas os peões", "فقط کنترل عابران پیاده"]], a: 1 },
  { q: "Qual a sinalização que prevalece sobre a restante?", fa: "کدام علامت بر سایر علائم برتری دارد؟", o: [
    ["Sinais luminosos", "چراغ‌های راهنمایی"],
    ["Marcas rodoviárias", "خط‌کشی‌های جاده"],
    ["Sinais verticais", "تابلوهای عمودی"],
    ["Ordens dos agentes de autoridade", "دستورات مأموران پلیس"]], a: 3 },
  { q: "Regra geral, os sinais triangulares são sinais de:", fa: "به طور کلی، تابلوهای مثلثی تابلوهای ... هستند:", o: [
    ["Aproximação", "هشدار پیش از رسیدن (نزدیک شدن)"],
    ["Local exato", "محل دقیق"],
    ["Local exato, mas apenas nas localidades", "محل دقیق، ولی فقط در داخل شهرها"],
    ["Aproximação, mas apenas nas autoestradas", "هشدار پیش از رسیدن، ولی فقط در آزادراه‌ها"]], a: 0 },
  { q: "Os sinais de proibição têm geralmente que forma?", fa: "تابلوهای ممنوعیت معمولاً چه شکلی دارند؟", o: [
    ["Circular, fundo azul", "دایره‌ای، زمینه آبی"],
    ["Circular, fundo branco e borda vermelha", "دایره‌ای، زمینه سفید با حاشیه قرمز"],
    ["Triangular, fundo branco", "مثلثی، زمینه سفید"],
    ["Retangular, fundo azul", "مستطیلی، زمینه آبی"]], a: 1 },
  { q: "Qual é a cor predominante dos sinais de obrigação?", fa: "رنگ غالب تابلوهای اجباری چیست؟", o: [
    ["Vermelha", "قرمز"], ["Amarela", "زرد"], ["Azul", "آبی"], ["Branca", "سفید"]], a: 2 },
  { q: "O sinal “STOP” obriga o condutor a:", fa: "تابلوی «STOP» (ایست) راننده را ملزم می‌کند به:", o: [
    ["Reduzir a velocidade", "کاهش سرعت"],
    ["Parar apenas se houver trânsito", "توقف فقط در صورت وجود ترافیک"],
    ["Parar obrigatoriamente", "توقف اجباری"],
    ["Ceder passagem sem parar", "دادن حق تقدم بدون توقف"]], a: 2 },
  { q: "O sinal de cedência de passagem tem que forma?", fa: "تابلوی «رعایت حق تقدم» چه شکلی دارد؟", o: [
    ["Circular", "دایره‌ای"], ["Triangular invertido", "مثلث وارونه"], ["Retangular", "مستطیلی"], ["Octogonal", "هشت‌ضلعی"]], a: 1 },
  { q: "Um sinal quadrado ou retangular com fundo azul indica geralmente:", fa: "تابلوی مربع یا مستطیل با زمینه آبی معمولاً نشان‌دهنده چیست؟", o: [
    ["Proibição", "ممنوعیت"], ["Perigo", "خطر"], ["Informação", "اطلاعات"], ["Obrigação", "اجبار"]], a: 2 },
  { q: "As marcas rodoviárias servem para:", fa: "خط‌کشی‌های جاده برای چه هستند؟", o: [
    ["Substituir sinais verticais", "جایگزینی تابلوهای عمودی"],
    ["Complementar ou reforçar a sinalização", "تکمیل یا تقویت علائم"],
    ["Indicar apenas limites de velocidade", "فقط نشان دادن حد سرعت"],
    ["Informar sobre locais turísticos", "اطلاع‌رسانی درباره مکان‌های گردشگری"]], a: 1 },
  { q: "Uma linha longitudinal contínua significa:", fa: "خط طولی ممتد به چه معناست؟", o: [
    ["Possibilidade de ultrapassagem", "امکان سبقت"],
    ["Proibição de mudar de via", "ممنوعیت تغییر مسیر"],
    ["Proibição de pisar ou de transpor", "ممنوعیت رفتن روی آن یا عبور از آن"],
    ["Obrigação de parar", "الزام به توقف"]], a: 2 },
  { q: "A linha longitudinal descontínua permite:", fa: "خط طولی منقطع اجازه چه کاری را می‌دهد؟", o: [
    ["Parar na faixa de rodagem", "توقف در سواره‌رو"],
    ["Ultrapassar, se seguro", "سبقت، در صورت ایمن بودن"],
    ["Circular apenas a baixa velocidade", "حرکت فقط با سرعت کم"],
    ["Proibir mudança de direção", "ممنوع کردن تغییر جهت"]], a: 1 },
  { q: "O que indicam as marcas transversais descontínuas?", fa: "خطوط عرضی منقطع چه چیزی را نشان می‌دهند؟", o: [
    ["Passagem obrigatória", "عبور اجباری"],
    ["Zona de estacionamento", "منطقه پارک"],
    ["Linha de cedência de passagem", "خط رعایت حق تقدم"],
    ["Proibição de parar", "ممنوعیت توقف"]], a: 2 },
  { q: "A sinalização luminosa destina-se principalmente a:", fa: "علائم نوری (چراغ‌ها) عمدتاً برای چه منظوری هستند؟", o: [
    ["Informar sobre locais", "اطلاع‌رسانی درباره مکان‌ها"],
    ["Regular o trânsito", "تنظیم ترافیک"],
    ["Substituir marcas rodoviárias", "جایگزینی خط‌کشی‌ها"],
    ["Alertar para perigos temporários", "هشدار درباره خطرات موقت"]], a: 1 },
  { q: "A luz vermelha de um semáforo significa:", fa: "چراغ قرمز راهنمایی به چه معناست؟", o: [
    ["Avançar com cuidado", "حرکت با احتیاط"], ["Reduzir velocidade", "کاهش سرعت"], ["Parar", "توقف"], ["Ceder passagem", "دادن حق تقدم"]], a: 2 },
  { q: "A luz amarela fixa indica:", fa: "چراغ زرد ثابت نشان‌دهنده چیست؟", o: [
    ["Avançar rapidamente", "حرکت سریع"],
    ["Parar, salvo se não for possível fazê-lo em segurança", "توقف، مگر اینکه توقف ایمن ممکن نباشد"],
    ["Ceder passagem", "دادن حق تقدم"],
    ["Circular com prioridade", "حرکت با حق تقدم"]], a: 1 },
  { q: "Um sinal temporário tem prioridade sobre:", fa: "تابلوی موقت بر چه چیزی برتری دارد؟", o: [
    ["Ordens policiais", "دستورات پلیس"], ["Sinais luminosos", "چراغ‌های راهنمایی"], ["Sinais permanentes", "تابلوهای دائمی"], ["Regras gerais de trânsito", "قوانین عمومی ترافیک"]], a: 2 },
  { q: "A cor amarela na sinalização temporária indica:", fa: "رنگ زرد در علائم موقت نشان‌دهنده چیست؟", o: [
    ["Informação turística", "اطلاعات گردشگری"],
    ["Sinalização definitiva", "علائم دائمی"],
    ["Obras ou situações temporárias", "عملیات راه‌سازی یا شرایط موقت"],
    ["Obrigação permanente", "اجبار دائمی"]], a: 2 },
  { q: "Qual destes sinais indica perigo?", fa: "کدام یک از این تابلوها خطر را نشان می‌دهد؟", o: [
    ["Fundo azul com símbolo branco", "زمینه آبی با نماد سفید"],
    ["Fundo branco com borda vermelha triangular", "مثلث با زمینه سفید و حاشیه قرمز"],
    ["Fundo branco circular", "دایره با زمینه سفید"],
    ["Fundo verde", "زمینه سبز"]], a: 1 },
  { q: "Os painéis adicionais servem para:", fa: "تابلوهای تکمیلی (زیرتابلوها) برای چه هستند؟", o: [
    ["Substituir sinais principais", "جایگزینی تابلوهای اصلی"],
    ["Reforçar o significado dos sinais", "تقویت معنای تابلوها"],
    ["Decorar os sinais", "تزئین تابلوها"],
    ["Indicar apenas limites de velocidade", "فقط نشان دادن حد سرعت"]], a: 1 },
  { q: "Um sinal de obrigação indica:", fa: "تابلوی اجباری نشان‌دهنده چیست؟", o: [
    ["Um comportamento proibido", "یک رفتار ممنوع"],
    ["Um comportamento facultativo", "یک رفتار اختیاری"],
    ["Um comportamento imposto", "یک رفتار الزامی"],
    ["Um comportamento perigoso", "یک رفتار خطرناک"]], a: 2 },
  { q: "O sinal de “Passagem para peões” pertence à categoria de:", fa: "تابلوی «گذرگاه عابر پیاده» جزو کدام دسته است؟", o: [
    ["Proibição", "ممنوعیت"], ["Perigo", "خطر"], ["Informação", "اطلاعات"], ["Obrigação", "اجبار"]], a: 2 },
  { q: "A sinalização horizontal é constituída por:", fa: "علائم افقی از چه چیزی تشکیل شده‌اند؟", o: [
    ["Sinais verticais", "تابلوهای عمودی"], ["Sinais luminosos", "چراغ‌های راهنمایی"], ["Marcas rodoviárias", "خط‌کشی‌های جاده"], ["Painéis eletrónicos", "تابلوهای الکترونیکی"]], a: 2 },
  { q: "Qual destes sinais indica fim de proibição?", fa: "کدام یک از این تابلوها پایان ممنوعیت را نشان می‌دهد؟", o: [
    ["Fundo azul", "زمینه آبی"],
    ["Fundo branco com barra preta diagonal", "زمینه سفید با خط مورب سیاه"],
    ["Fundo vermelho", "زمینه قرمز"],
    ["Forma triangular", "شکل مثلثی"]], a: 1 },
  { q: "Um sinal circular azul com seta branca indica:", fa: "تابلوی دایره‌ای آبی با فلش سفید نشان‌دهنده چیست؟", o: [
    ["Proibição", "ممنوعیت"], ["Perigo", "خطر"], ["Obrigação", "اجبار"], ["Informação", "اطلاعات"]], a: 2 },
  { q: "A sinalização vertical deve ser colocada:", fa: "تابلوهای عمودی باید کجا نصب شوند؟", o: [
    ["Apenas no centro da via", "فقط در وسط جاده"],
    ["Do lado esquerdo da via", "در سمت چپ جاده"],
    ["Do lado direito da via", "در سمت راست جاده"],
    ["Apenas acima da faixa de rodagem", "فقط بالای سواره‌رو"]], a: 2 },
  { q: "O sinal de “Via com prioridade” tem que forma?", fa: "تابلوی «راه دارای حق تقدم» چه شکلی دارد؟", o: [
    ["Circular", "دایره‌ای"], ["Triangular", "مثلثی"], ["Quadrada em losango", "مربع لوزی‌شکل"], ["Retangular", "مستطیلی"]], a: 2 },
  { q: "As faixas zebradas indicam:", fa: "خطوط هاشورخورده (زبرا) نشان‌دهنده چیست؟", o: [
    ["Zona de estacionamento", "منطقه پارک"],
    ["Área onde a circulação é proibida", "منطقه‌ای که تردد در آن ممنوع است"],
    ["Passagem obrigatória", "عبور اجباری"],
    ["Faixa de rodagem normal", "سواره‌روی عادی"]], a: 1 },
  { q: "A sinalização deve ser obedecida:", fa: "علائم راهنمایی باید چه زمانی رعایت شوند؟", o: [
    ["Apenas se não houver trânsito", "فقط اگر ترافیک نباشد"],
    ["Apenas durante o dia", "فقط در طول روز"],
    ["Sempre", "همیشه"],
    ["Apenas por condutores profissionais", "فقط توسط رانندگان حرفه‌ای"]], a: 2 },
  { q: "Quando dois sinais se contradizem, deve obedecer-se:", fa: "وقتی دو علامت با هم تناقض دارند، باید از کدام پیروی کرد؟", o: [
    ["Ao mais antigo", "قدیمی‌تر"], ["Ao mais visível", "واضح‌تر"], ["Ao de maior dimensão", "بزرگ‌تر"], ["Ao que tem prioridade legal", "آنکه از نظر قانونی اولویت دارد"]], a: 3 },
  { q: "Um sinal luminoso intermitente amarelo indica:", fa: "چراغ زرد چشمک‌زن نشان‌دهنده چیست؟", o: [
    ["Paragem obrigatória", "توقف اجباری"], ["Proibição de passagem", "ممنوعیت عبور"], ["Atenção especial", "توجه ویژه (احتیاط)"], ["Via cortada", "جاده بسته"]], a: 2 }
];
