const listenPrompt = 'Chạm từng loa để nghe. Loa nào đọc giống mẫu?';
const picturePrompt = 'Chạm từng tranh để nghe. Tiếng nào có vần này?';

const anLesson = {
    rhyme: 'an',
    intro: 'Chào con! Hôm nay mình học vần an. Chạm một chiếc loa để nghe, rồi chạm dấu tích để chọn nhé.',
    complete: 'Hoa nở rồi! Hôm nay mình đã chơi với vần an.',
    questions: [
        {
            type: 'listen',
            title: 'Tai thỏ nghe tài',
            prompt: listenPrompt,
            options: [{ text: 'an' }, { text: 'am' }],
            answer: 'an',
            hint: 'Nghe mẫu rồi chạm từng loa nhé.',
            success: 'Đúng rồi! Đó là vần an.',
        },
        {
            type: 'match',
            title: 'Tìm thẻ giống mẫu',
            prompt: 'Nhìn thẻ của Thỏ. Chạm thẻ giống vậy.',
            options: [{ text: 'am' }, { text: 'an' }, { text: 'at' }],
            answer: 'an',
            hint: 'Con nhìn chữ cuối của mẫu nhé.',
            success: 'Hai thẻ giống nhau. Đây là vần an!',
        },
        {
            type: 'picture',
            title: 'Bức tranh biết nói',
            prompt: 'Nghe tên hai bức tranh. Tiếng nào có vần an?',
            spokenPrompt: picturePrompt,
            options: [{ text: 'bàn', picture: 'table' }, { text: 'mèo', picture: 'cat' }],
            answer: 'bàn',
            hint: 'Nghe mẫu rồi chạm từng tranh nhé.',
            success: 'Trong tiếng bàn có vần an.',
        },
        {
            type: 'build',
            title: 'Ghép chữ cùng Thỏ',
            prompt: 'Ghép vần an giống mẫu. Chạm chữ cho ô đầu, rồi đến ô sau.',
            options: [{ text: 'n' }, { text: 'a' }, { text: 'm' }],
            answer: 'an',
            hint: 'Con nhìn chữ trong mẫu ở ô đang sáng nhé.',
            success: 'Con ghép được vần an rồi!',
        },
        {
            type: 'picture',
            title: 'Thử với tiếng mới',
            prompt: 'Nghe tên hai bức tranh. Tiếng nào có vần an?',
            spokenPrompt: picturePrompt,
            options: [{ text: 'đàn', picture: 'guitar' }, { text: 'đèn', picture: 'lamp' }],
            answer: 'đàn',
            hint: 'Nghe mẫu rồi chạm từng tranh nhé.',
            success: 'Trong tiếng đàn có vần an.',
        },
    ],
};

const amLesson = {
    rhyme: 'am',
    intro: 'Chào con! Hôm nay mình học vần am. Chạm một chiếc loa để nghe, rồi chạm dấu tích để chọn nhé.',
    complete: 'Hoa nở rồi! Hôm nay mình đã chơi với vần am.',
    questions: [
        {
            type: 'listen',
            title: 'Tai thỏ nghe tài',
            prompt: listenPrompt,
            options: [{ text: 'am' }, { text: 'an' }],
            answer: 'am',
            hint: 'Nghe mẫu rồi chạm từng loa nhé.',
            success: 'Đúng rồi! Đó là vần am.',
        },
        {
            type: 'match',
            title: 'Tìm thẻ giống mẫu',
            prompt: 'Nhìn thẻ của Thỏ. Chạm thẻ giống vậy.',
            options: [{ text: 'an' }, { text: 'am' }, { text: 'at' }],
            answer: 'am',
            hint: 'Con nhìn chữ cuối của mẫu nhé.',
            success: 'Hai thẻ giống nhau. Đây là vần am!',
        },
        {
            type: 'picture',
            title: 'Bức tranh biết nói',
            prompt: 'Nghe tên hai bức tranh. Tiếng nào có vần am?',
            spokenPrompt: picturePrompt,
            options: [{ text: 'cam', picture: 'orange' }, { text: 'cua', picture: 'crab' }],
            answer: 'cam',
            hint: 'Nghe mẫu rồi chạm từng tranh nhé.',
            success: 'Trong tiếng cam có vần am.',
        },
        {
            type: 'build',
            title: 'Ghép chữ cùng Thỏ',
            prompt: 'Ghép vần am giống mẫu. Chạm chữ cho ô đầu, rồi đến ô sau.',
            options: [{ text: 'n' }, { text: 'a' }, { text: 'm' }],
            answer: 'am',
            hint: 'Con nhìn chữ trong mẫu ở ô đang sáng nhé.',
            success: 'Con ghép được vần am rồi!',
        },
        {
            type: 'picture',
            title: 'Thử với tiếng mới',
            prompt: 'Nghe tên hai bức tranh. Tiếng nào có vần am?',
            spokenPrompt: picturePrompt,
            options: [{ text: 'thảm', picture: 'rug' }, { text: 'thỏ', picture: 'rabbit' }],
            answer: 'thảm',
            hint: 'Nghe mẫu rồi chạm từng tranh nhé.',
            success: 'Trong tiếng thảm có vần am.',
        },
    ],
};

const lessons = [anLesson, amLesson];
