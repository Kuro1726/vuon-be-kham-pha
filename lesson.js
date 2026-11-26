const listenPrompt = 'Con chạm vào từng chiếc loa để nghe nhé. Chiếc loa nào đọc giống Thỏ nhỉ?';
const picturePrompt = 'Con nghe Thỏ gọi tên rồi tìm đúng bức tranh nhé.';
const roundIntro = 'Cùng Thỏ chơi năm câu và làm hoa nở nhé!';
const roundComplete = 'Năm cánh hoa đã nở rồi! Con nghỉ một chút hay chơi tiếp cùng Thỏ nhé.';
const questionInstructions = {
    listen: listenPrompt,
    match: 'Con nhìn thẻ của Thỏ rồi chạm vào thẻ giống hệt nhé!',
    picture: picturePrompt,
    build: 'Con nhìn mẫu rồi chạm từng chữ để ghép giống Thỏ nhé.',
    missing: 'Một chữ đang trốn rồi! Con nhìn mẫu và tìm chữ còn thiếu nhé.',
    memory: 'Con nhìn thẻ của Thỏ rồi chọn hai thẻ giống mẫu nhé.',
    sort: 'Con đưa tiếng Thỏ đọc về ngôi nhà có vần giống nhé.',
    water: 'Con nhìn thẻ của Thỏ rồi chạm vào thẻ giống hệt nhé!',
    'word-picture': 'Con nghe Thỏ gọi tên rồi tìm đúng bức tranh nhé.',
    pair: 'Con chọn hai tranh có vần Thỏ đọc nhé.',
    'read-word': 'Con bấm micro rồi đọc từ trong tranh cho Thỏ nghe nhé.',
};
const questionNames = {
    listen: 'Tai thỏ nghe tài', match: 'Tìm thẻ giống mẫu', picture: 'Bức tranh biết nói',
    build: 'Ghép chữ cùng Thỏ', missing: 'Chữ nào trốn rồi?', memory: 'Tìm hai thẻ giống mẫu',
    sort: 'Đưa tiếng về nhà', water: 'Tưới hoa cùng Thỏ', 'word-picture': 'Thỏ đang gọi ai?', pair: 'Hai bạn cùng vần', 'read-word':'Đọc từ cho Thỏ nghe',
};
const questionHint = 'Con nhìn kỹ chữ cuối trên thẻ của Thỏ nhé.';
const questionSuccess = 'Con tìm đúng rồi!';

function makeLesson(rhyme, contrast, words, distractor) {
    const letters = [...new Set([rhyme[1], rhyme[0], ...'nmt'])].slice(0, 3);
    const otherRhyme = contrast;
    const make = (type, extra = {}) => ({
        id: `${rhyme}:${type}`, type, title: questionNames[type], prompt: questionInstructions[type],
        spokenPrompt: questionInstructions[type], answer: rhyme, hint: questionHint, success: questionSuccess, ...extra,
    });
    const questionPool = [
        make('word-picture', {id:`${rhyme}:listen`,retired:true,options:[words[0],distractor],answer:words[0].text,sampleAudio:words[0].text,answerSpeech:words[0].text}),
        make('match', { options: [rhyme,otherRhyme, rhyme==='at'?'am':'at'].filter((x,i,a)=>a.indexOf(x)===i).map(text=>({text})) }),
        make('word-picture', {id:`${rhyme}:picture`,options:[words[0],distractor],answer:words[0].text,sampleAudio:words[0].text,answerSpeech:words[0].text}),
        make('build', { options:letters.map(text=>({text})), hint:'Con nhìn chữ trong mẫu ở ô đang sáng rồi thử lại nhé.' }),
        make('missing', { options:[...new Set([rhyme[1],...'nmt'])].slice(0,2).map(text=>({text})), answer:rhyme[1] }),
        make('memory', { options:[{text:rhyme},{text:rhyme},{text:otherRhyme},{text:otherRhyme}], hint:questionInstructions.match }),
        make('sort', { options:[{text:rhyme},{text:otherRhyme}], modelPicture:words[0].picture, sampleAudio:words[0].text }),
        make('water', { options:[...new Set([rhyme,otherRhyme,rhyme==='at'?'am':'at'])].map(text=>({text})), confirmLabel:'Tưới hoa' }),
        make('word-picture', { options:[words[1],distractor], answer:words[1].text, sampleAudio:words[1].text, answerSpeech:words[1].text }),
        make('pair', { options:[...words,distractor], correctTexts:words.map(w=>w.text) }),
    ];
    words.forEach((word,index)=>questionPool.push(make('read-word',{id:`${rhyme}:read-word-${index+1}`,options:[word],answer:word.text,answerSpeech:word.text,sampleAudio:word.text,modelPicture:word.picture})));
    return { rhyme, intro:roundIntro, complete:roundComplete, words, questionPool,
        // Five slots remain the public lesson contract; the chosen deck is stored separately.
        questions:[questionPool[0],questionPool[1],questionPool[2],questionPool[3],questionPool[8]] };
}
const anLesson = makeLesson('an','am',[{text:'bàn',picture:'table'},{text:'đàn',picture:'guitar'}],{text:'mèo',picture:'cat'});
const amLesson = makeLesson('am','an',[{text:'cam',picture:'orange'},{text:'thảm',picture:'rug'}],{text:'cua',picture:'crab'});
const enLesson = makeLesson('en','an',[{text:'đèn',picture:'lamp'},{text:'sen',picture:'lotus'}],{text:'cam',picture:'orange'});
const atLesson = makeLesson('at','an',[{text:'bát',picture:'bowl'},{text:'quạt',picture:'fan'}],{text:'mèo',picture:'cat'});
const onLesson = makeLesson('on','an',[{text:'nón',picture:'hat'},{text:'lon',picture:'can'}],{text:'cua',picture:'crab'});
const imLesson = makeLesson('im','it',[{text:'chim',picture:'bird'},{text:'tim',picture:'heart'}],{text:'mèo',picture:'cat'});
const itLesson = makeLesson('it','im',[{text:'vịt',picture:'duck'},{text:'mít',picture:'jackfruit'}],{text:'cam',picture:'orange'});
const utLesson = makeLesson('ut','uc',[{text:'bút',picture:'pen'},{text:'nút',picture:'button'}],{text:'cua',picture:'crab'});
const ucLesson = makeLesson('uc','ut',[{text:'cúc',picture:'daisy'},{text:'trúc',picture:'bamboo'}],{text:'nón',picture:'hat'});
const ocLesson = makeLesson('oc','on',[{text:'cóc',picture:'toad'},{text:'sóc',picture:'squirrel'}],{text:'đàn',picture:'guitar'});
const aiLesson = makeLesson('ai','an',[{text:'tai',picture:'ear'},{text:'chai',picture:'bottle'}],{text:'mèo',picture:'cat'});
const aoLesson = makeLesson('ao','ai',[{text:'táo',picture:'apple'},{text:'cáo',picture:'seat-fox'}],{text:'mèo',picture:'cat'});
const oiLesson = makeLesson('oi','on',[{text:'voi',picture:'elephant'},{text:'còi',picture:'whistle'}],{text:'cua',picture:'crab'});
const uaLesson = makeLesson('ua','ut',[{text:'cua',picture:'crab'},{text:'rùa',picture:'turtle'}],{text:'vịt',picture:'duck'});
const emLesson = makeLesson('em','en',[{text:'kem',picture:'icecream'},{text:'tem',picture:'stamp'}],{text:'bút',picture:'pen'});
const auLesson = makeLesson('au','ao',[{text:'tàu',picture:'train'},{text:'rau',picture:'veggie'}],{text:'mèo',picture:'cat'});
const au2Lesson = makeLesson('âu','au',[{text:'gấu',picture:'seat-bear'},{text:'cầu',picture:'bridge'}],{text:'cua',picture:'crab'});
const oi2Lesson = makeLesson('ôi','oi',[{text:'nồi',picture:'pot'},{text:'chổi',picture:'broom'}],{text:'bát',picture:'bowl'});
const ay2Lesson = makeLesson('ây','ay',[{text:'cây',picture:'tree'},{text:'mây',picture:'cloud'}],{text:'sen',picture:'lotus'});
const ayLesson = makeLesson('ay','ai',[{text:'tay',picture:'hand'},{text:'váy',picture:'dress'}],{text:'nón',picture:'hat'});
const iaLesson = makeLesson('ia','im',[{text:'thìa',picture:'spoon'},{text:'đĩa',picture:'plate'}],{text:'bút',picture:'pen'});
const eoLesson = makeLesson('eo','em',[{text:'mèo',picture:'cat'},{text:'kẹo',picture:'candy'}],{text:'cam',picture:'orange'});
const inhLesson = makeLesson('inh','im',[{text:'kính',picture:'glasses'},{text:'bình',picture:'vase'}],{text:'đèn',picture:'lamp'});
const ongLesson = makeLesson('ong','on',[{text:'ong',picture:'bee'},{text:'bóng',picture:'toy-ball'}],{text:'sóc',picture:'squirrel'});
const oaLesson = makeLesson('oa','oi',[{text:'hoa',picture:'flower'},{text:'loa',picture:'speaker'}],{text:'táo',picture:'apple'});
const anhLesson = makeLesson('anh','an',[{text:'bánh',picture:'cake'},{text:'tranh',picture:'painting'}],{text:'nến',picture:'candle'});
const en2Lesson = makeLesson('ên','en',[{text:'nến',picture:'candle'},{text:'nhện',picture:'spider'}],{text:'cơm',picture:'rice'});
const om2Lesson = makeLesson('ơm','on',[{text:'cơm',picture:'rice'},{text:'rơm',picture:'straw'}],{text:'cún',picture:'puppy'});
const unLesson = makeLesson('un','ut',[{text:'cún',picture:'puppy'},{text:'giun',picture:'worm'}],{text:'mưa',picture:'rain'});
const ua2Lesson = makeLesson('ưa','ua',[{text:'mưa',picture:'rain'},{text:'dưa',picture:'watermelon'}],{text:'bánh',picture:'cake'});
const lessons = [anLesson,amLesson,enLesson,atLesson,onLesson,imLesson,itLesson,utLesson,ucLesson,ocLesson,aiLesson,aoLesson,oiLesson,uaLesson,emLesson,auLesson,au2Lesson,oi2Lesson,ay2Lesson,ayLesson,iaLesson,eoLesson,inhLesson,ongLesson,oaLesson,anhLesson,en2Lesson,om2Lesson,unLesson,ua2Lesson];

function chooseRound(entry, previous = []) {
    const choose = (items) => items[Math.floor(Math.random()*items.length)];
    const pool=entry.questionPool.filter(q=>!q.retired);
    const picks=[];
    const add=(types)=>{const options=pool.filter(q=>types.includes(q.type)&&!picks.includes(q)&&!picks.some(p=>p.type===q.type));if(options.length)picks.push(choose(options));};
    // Seven short, varied actions: controls first, then two different picture words, then reading.
    add(['match']);
    add(['word-picture']);
    add(['sort','water']);
    add(['missing','build']);
    add(['memory','pair']);
    const secondPicture=pool.filter(q=>q.type==='word-picture'&&!picks.includes(q));
    if(secondPicture.length)picks.push(choose(secondPicture));
    const reading=pool.filter(q=>q.type==='read-word');
    picks.push(choose(reading));
    if(previous.length===picks.length&&picks.every((q,i)=>q.id===previous[i])) {
        const alternative=reading.find(q=>!picks.includes(q));
        if(alternative)picks[picks.length-1]=alternative;
    }
    return picks;
}
