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
const lessons = [anLesson,amLesson,enLesson,atLesson,onLesson,imLesson,itLesson,utLesson,ucLesson,ocLesson,aiLesson];

function chooseRound(entry, previous = []) {
    const choose = (items) => items[Math.floor(Math.random()*items.length)];
    const pool=entry.questionPool.filter(q=>!q.retired);
    const picks=[];
    const add=(types)=>{const options=pool.filter(q=>types.includes(q.type)&&!picks.includes(q)&&!picks.some(p=>p.type===q.type));if(options.length)picks.push(choose(options));};
    // Two quick, distinct actions teach the controls before multi-step tasks.
    add(['match']);
    add(['word-picture']);
    add(['sort','water']);
    add(['missing','build','memory','pair']);
    const reading=pool.filter(q=>q.type==='read-word');
    const newWord=reading.filter(q=>!picks.some(p=>p.answerSpeech===q.answer));
    picks.push(choose(newWord.length?newWord:reading));
    if(previous.length===5&&picks.every((q,i)=>q.id===previous[i])) {
        const alternative=pool.find(q=>!picks.includes(q)&&q.type==='read-word');
        if(alternative)picks[4]=alternative;
    }
    return picks;
}
