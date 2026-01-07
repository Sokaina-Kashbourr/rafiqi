<?php

namespace Database\Seeders;

use App\Models\Chapter;
use App\Models\Question;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class QuestionSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get some chapters to seed questions for
        $algebraChapter = Chapter::where('title', 'Algebra Basics')->first();
        $geometryChapter = Chapter::where('title', 'Geometry Fundamentals')->first();
        $mechanicsChapter = Chapter::where('title', 'Mechanics')->first();
        
        // Literature chapters
        $arabicGrammarChapter = Chapter::where('title', 'Arabic Grammar Basics')->first();
        $classicalArabicChapter = Chapter::where('title', 'Classical Arabic Literature')->first();
        $englishGrammarChapter = Chapter::where('title', 'English Grammar Fundamentals')->first();
        $shakespeareChapter = Chapter::where('title', 'Shakespearean Literature')->first();
        $wwiiChapter = Chapter::where('title', 'World War II')->first();
        $ancientCivChapter = Chapter::where('title', 'Ancient Civilizations')->first();
        $physicalGeoChapter = Chapter::where('title', 'Physical Geography')->first();
        $humanGeoChapter = Chapter::where('title', 'Human Geography')->first();

        if (!$algebraChapter) {
            $this->command->error('Chapters must be seeded first. Run ChapterSeeder.');
            return;
        }

        // Algebra questions (20+ questions total)
        $algebraQuestions = [
            // Medium MCQ questions
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'ما هو حل المعادلة x + 5 = 10؟',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x = 3', 'x = 5', 'x = 10', 'x = 15'],
                'correct_option' => 'x = 5',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'قيمة: 2/3 + 3/2 =',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['17/6', '13/6', '11/6', '14/6'],
                'correct_option' => '13/6',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'إذا كان س = 5، فإن قيمة 2س + 3 =',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['10', '13', '12', '11'],
                'correct_option' => '13',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'ناتج تحليل: x² - 9 =',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['(x - 3)(x + 3)', '(x - 9)(x + 1)', '(x - 3)(x - 3)', '(x + 9)(x - 1)'],
                'correct_option' => '(x - 3)(x + 3)',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'ميل المستقيم الأفقي يساوي:',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['0', '1', 'غير معرّف', '-1'],
                'correct_option' => '0',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'حل المعادلة: 3x = 18 هو:',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['5', '6', '7', '8'],
                'correct_option' => '6',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'حل المعادلة بالنسبة لـ y: 2y - 3 = 7',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['y = 2', 'y = 5', 'y = 10', 'y = 14'],
                'correct_option' => 'y = 5',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'بسّط: 3x + 2x - x',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['4x', '5x', '6x', 'x'],
                'correct_option' => '4x',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'ما هو ناتج فك 2(x + 3)؟',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['2x + 3', '2x + 5', '2x + 6', 'x + 6'],
                'correct_option' => '2x + 6',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'حل المعادلة: 3x + 4 = 16',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x = 4', 'x = 5', 'x = 6', 'x = 7'],
                'correct_option' => 'x = 4',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'ما قيمة 5a - 2a عندما a = 3؟',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['3', '6', '9', '15'],
                'correct_option' => '9',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'حل المعادلة: x/2 = 6',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x = 3', 'x = 8', 'x = 12', 'x = 18'],
                'correct_option' => 'x = 12',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'بسّط: (x + 2)(x + 3)',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x² + 5x + 6', 'x² + 6', 'x² + 5x', '2x + 5'],
                'correct_option' => 'x² + 5x + 6',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'ما معامل x في 5x + 3؟',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['5', '3', 'x', '8'],
                'correct_option' => '5',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'حل المعادلة: 2x + 5 = 3x - 1',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x = 4', 'x = 5', 'x = 6', 'x = 7'],
                'correct_option' => 'x = 6',
            ],
            // Hard questions (5 questions)
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'حلل: x² - 9',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['(x - 3)(x + 3)', '(x - 9)(x + 1)', '(x - 3)²', '(x + 3)²'],
                'correct_option' => '(x - 3)(x + 3)',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'حل المعادلة التربيعية: x² - 5x + 6 = 0',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['x = 2 أو x = 3', 'x = 1 أو x = 6', 'x = -2 أو x = -3', 'x = 0 أو x = 5'],
                'correct_option' => 'x = 2 أو x = 3',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'بسّط: (x² - 4) / (x - 2)',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['x - 2', 'x + 2', 'x² - 2', 'x + 4'],
                'correct_option' => 'x + 2',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'ما مجموعة حل |x - 3| = 5؟',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['x = 8', 'x = -2', 'x = 8 أو x = -2', 'x = 3'],
                'correct_option' => 'x = 8 أو x = -2',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'حل النظام: x + y = 5 و 2x - y = 1',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['x = 2, y = 3', 'x = 3, y = 2', 'x = 1, y = 4', 'x = 4, y = 1'],
                'correct_option' => 'x = 2, y = 3',
            ],
            // True/False Questions
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'الجذر التربيعي لـ 16 هو ±4.',
                'question_type' => 'tf',
                'level' => 'medium',
                'options' => ['صحيح', 'خطأ'],
                'correct_option' => 'صحيح',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'العدد الأولي هو الذي يقبل القسمة على نفسه وعلى 1 فقط.',
                'question_type' => 'tf',
                'level' => 'medium',
                'options' => ['صحيح', 'خطأ'],
                'correct_option' => 'صحيح',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => '1 عددٌ أولي.',
                'question_type' => 'tf',
                'level' => 'medium',
                'options' => ['صحيح', 'خطأ'],
                'correct_option' => 'خطأ',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => '4 عددٌ زوجي وأيضًا عددٌ غير أولي.',
                'question_type' => 'tf',
                'level' => 'medium',
                'options' => ['صحيح', 'خطأ'],
                'correct_option' => 'صحيح',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => '6/9 = 2/3.',
                'question_type' => 'tf',
                'level' => 'hard',
                'options' => ['صحيح', 'خطأ'],
                'correct_option' => 'صحيح',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'المعادلة x² + 1 = 0 لها حل حقيقي.',
                'question_type' => 'tf',
                'level' => 'hard',
                'options' => ['صحيح', 'خطأ'],
                'correct_option' => 'خطأ',
            ],
        ];

        // Geometry questions
        $geometryQuestions = [];
        if ($geometryChapter) {
            $geometryQuestions = [
                [
                    'chapter_id' => $geometryChapter->id,
                    'question_text' => 'ما مجموع زوايا المثلث؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['90°', '180°', '270°', '360°'],
                    'correct_option' => '180°',
                ],
                [
                    'chapter_id' => $geometryChapter->id,
                    'question_text' => 'ما مساحة دائرة نصف قطرها 5؟',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['10π', '25π', '50π', '100π'],
                    'correct_option' => '25π',
                ],
            ];
        }

        // Physics questions
        $physicsQuestions = [];
        if ($mechanicsChapter) {
            $physicsQuestions = [
                [
                    'chapter_id' => $mechanicsChapter->id,
                    'question_text' => 'ما صيغة الطاقة الحركية؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['mgh', '½mv²', 'Fd', 'ma'],
                    'correct_option' => '½mv²',
                ],
                [
                    'chapter_id' => $mechanicsChapter->id,
                    'question_text' => 'إذا سارت سيارة 100 كم في ساعتين، فما متوسط سرعتها؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['50 km/h', '100 km/h', '200 km/h', '25 km/h'],
                    'correct_option' => '50 km/h',
                ],
            ];
        }

        // Arabic Grammar questions
        $arabicGrammarQuestions = [];
        if ($arabicGrammarChapter) {
            $arabicGrammarQuestions = [
                // MCQ Questions
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'ما نوع الأسلوب في الجملة: "ما أجملَ العلمَ!"؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['نهي', 'تعجب', 'استفهام', 'أمر'],
                    'correct_option' => 'تعجب',
                ],
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'الكلمة التي كُتبت كتابةً صحيحةً هي:',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['مسؤل', 'مسؤال', 'مسؤول', 'مسوؤل'],
                    'correct_option' => 'مسؤول',
                ],
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'ما نوع الصورة البلاغية في: "العلم نورٌ يهدي العقول"؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['استعارة', 'تشبيه', 'كناية', 'طباق'],
                    'correct_option' => 'استعارة',
                ],
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'ضد كلمة "الكرم" هو:',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['الجود', 'الشح', 'الشجاعة', 'الصبر'],
                    'correct_option' => 'الشح',
                ],
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'علامة إعراب الفاعل تكون دائمًا:',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['النصب', 'الجّر', 'الرفع', 'السكون'],
                    'correct_option' => 'الرفع',
                ],
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'ما المصطلح النحوي لكلمة "إعراب" في العربية؟',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['علامة الإعراب', 'الجذر', 'الوزن', 'الاشتقاق'],
                    'correct_option' => 'علامة الإعراب',
                ],
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'ما هو المصطلح النحوي للكلمة التي تأتي بعد الفعل وتكمل معناه؟',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['المفعول به', 'المفعول المطلق', 'المفعول لأجله', 'المفعول معه'],
                    'correct_option' => 'المفعول به',
                ],
                // True/False Questions
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'تُكتب الهمزة المتوسطة على الألف إذا كانت مفتوحة وما قبلها مفتوح.',
                    'question_type' => 'tf',
                    'level' => 'medium',
                    'options' => ['صحيح', 'خطأ'],
                    'correct_option' => 'صحيح',
                ],
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'المفعول به اسمٌ مرفوعٌ دائمًا.',
                    'question_type' => 'tf',
                    'level' => 'medium',
                    'options' => ['صحيح', 'خطأ'],
                    'correct_option' => 'خطأ',
                ],
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'طباق الإيجاب يكون بين كلمتين متضادتين.',
                    'question_type' => 'tf',
                    'level' => 'medium',
                    'options' => ['صحيح', 'خطأ'],
                    'correct_option' => 'صحيح',
                ],
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'الفاعل قد يأتي بعد الفعل أو قبله.',
                    'question_type' => 'tf',
                    'level' => 'hard',
                    'options' => ['صحيح', 'خطأ'],
                    'correct_option' => 'صحيح',
                ],
                [
                    'chapter_id' => $arabicGrammarChapter->id,
                    'question_text' => 'كلمة "السماء" اسمٌ معتلّ الآخر.',
                    'question_type' => 'tf',
                    'level' => 'hard',
                    'options' => ['صحيح', 'خطأ'],
                    'correct_option' => 'صحيح',
                ],
            ];
        }

        // Classical Arabic Literature questions
        $classicalArabicQuestions = [];
        if ($classicalArabicChapter) {
            $classicalArabicQuestions = [
                [
                    'chapter_id' => $classicalArabicChapter->id,
                    'question_text' => 'Who is considered the greatest pre-Islamic poet?',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['المتنبي', 'أبو تمام', 'امرؤ القيس', 'الفرزدق'],
                    'correct_option' => 'امرؤ القيس',
                ],
                [
                    'chapter_id' => $classicalArabicChapter->id,
                    'question_text' => 'What is the name of the famous collection of Arabic poetry?',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['المعلقات', 'الأمثال', 'البيان', 'البديع'],
                    'correct_option' => 'المعلقات',
                ],
                [
                    'chapter_id' => $classicalArabicChapter->id,
                    'question_text' => 'Which literary form is characterized by rhymed prose?',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['شعر', 'نثر', 'سجع', 'قافية'],
                    'correct_option' => 'سجع',
                ],
            ];
        }

        // English Grammar questions (keep in English)
        $englishGrammarQuestions = [];
        if ($englishGrammarChapter) {
            $englishGrammarQuestions = [
                [
                    'chapter_id' => $englishGrammarChapter->id,
                    'question_text' => 'What is the past tense of "go"?',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['goed', 'went', 'gone', 'going'],
                    'correct_option' => 'went',
                ],
                [
                    'chapter_id' => $englishGrammarChapter->id,
                    'question_text' => 'Which sentence is grammatically correct?',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['He don\'t like it', 'He doesn\'t like it', 'He doesn\'t likes it', 'He don\'t likes it'],
                    'correct_option' => 'He doesn\'t like it',
                ],
                [
                    'chapter_id' => $englishGrammarChapter->id,
                    'question_text' => 'What is the plural form of "child"?',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['childs', 'children', 'childrens', 'child'],
                    'correct_option' => 'children',
                ],
                [
                    'chapter_id' => $englishGrammarChapter->id,
                    'question_text' => 'Identify the type of clause: "Although it was raining"',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['Independent clause', 'Dependent clause', 'Noun clause', 'Adjective clause'],
                    'correct_option' => 'Dependent clause',
                ],
                [
                    'chapter_id' => $englishGrammarChapter->id,
                    'question_text' => 'What is the passive voice of "The cat chased the mouse"?',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['The mouse was chased by the cat', 'The mouse is chased by the cat', 'The mouse chased the cat', 'The cat was chased by the mouse'],
                    'correct_option' => 'The mouse was chased by the cat',
                ],
            ];
        }

        // Shakespeare questions
        $shakespeareQuestions = [];
        if ($shakespeareChapter) {
            $shakespeareQuestions = [
                [
                    'chapter_id' => $shakespeareChapter->id,
                    'question_text' => 'في أي مسرحية يقول الشخصية "To be or not to be"؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['ماكبث', 'هاملت', 'روميو وجولييت', 'عطيل'],
                    'correct_option' => 'هاملت',
                ],
                [
                    'chapter_id' => $shakespeareChapter->id,
                    'question_text' => 'كم سونيتة كتب شكسبير؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['100', '126', '154', '200'],
                    'correct_option' => '154',
                ],
                [
                    'chapter_id' => $shakespeareChapter->id,
                    'question_text' => 'ما الموضوع الرئيسي لمسرحية "روميو وجولييت"؟',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['الانتقام', 'الحب والقدر', 'الطموح', 'الغيرة'],
                    'correct_option' => 'الحب والقدر',
                ],
            ];
        }

        // World War II questions
        $wwiiQuestions = [];
        if ($wwiiChapter) {
            $wwiiQuestions = [
                [
                    'chapter_id' => $wwiiChapter->id,
                    'question_text' => 'في أي عام انتهت الحرب العالمية الثانية؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['1943', '1944', '1945', '1946'],
                    'correct_option' => '1945',
                ],
                [
                    'chapter_id' => $wwiiChapter->id,
                    'question_text' => 'ما الحدث الذي مثّل بداية الحرب العالمية الثانية؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['هجوم بيرل هاربور', 'غزو بولندا', 'معركة ستالينجراد', 'يوم النصر'],
                    'correct_option' => 'غزو بولندا',
                ],
                [
                    'chapter_id' => $wwiiChapter->id,
                    'question_text' => 'من كان زعيم ألمانيا النازية خلال الحرب العالمية الثانية؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['موسوليني', 'هتلر', 'ستالين', 'تشرشل'],
                    'correct_option' => 'هتلر',
                ],
                [
                    'chapter_id' => $wwiiChapter->id,
                    'question_text' => 'ما الاسم الرمزي لعملية يوم النصر (D-Day)؟',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['عملية Overlord', 'عملية Barbarossa', 'عملية Market Garden', 'عملية Torch'],
                    'correct_option' => 'عملية Overlord',
                ],
            ];
        }

        // Ancient Civilizations questions
        $ancientCivQuestions = [];
        if ($ancientCivChapter) {
            $ancientCivQuestions = [
                [
                    'chapter_id' => $ancientCivChapter->id,
                    'question_text' => 'أي حضارة قديمة بنت الأهرامات؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['الإغريق', 'الرومان', 'المصريون', 'بلاد ما بين النهرين'],
                    'correct_option' => 'المصريون',
                ],
                [
                    'chapter_id' => $ancientCivChapter->id,
                    'question_text' => 'ما أول لغة مكتوبة؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['الهيروغليفية', 'المسمارية', 'اللاتينية', 'اليونانية'],
                    'correct_option' => 'المسمارية',
                ],
                [
                    'chapter_id' => $ancientCivChapter->id,
                    'question_text' => 'أي دولة مدينة يونانية اشتهرت بمجتمعها العسكري؟',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['أثينا', 'إسبرطة', 'طيبة', 'كورنث'],
                    'correct_option' => 'إسبرطة',
                ],
            ];
        }

        // Physical Geography questions
        $physicalGeoQuestions = [];
        if ($physicalGeoChapter) {
            $physicalGeoQuestions = [
                [
                    'chapter_id' => $physicalGeoChapter->id,
                    'question_text' => 'ما العملية التي تتحلل بها الصخور؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['التعرية', 'التجوية', 'الترسيب', 'التراكم'],
                    'correct_option' => 'التجوية',
                ],
                [
                    'chapter_id' => $physicalGeoChapter->id,
                    'question_text' => 'أي محيط هو الأكبر؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['الأطلسي', 'الهندي', 'المتجمد الشمالي', 'الهادئ'],
                    'correct_option' => 'الهادئ',
                ],
                [
                    'chapter_id' => $physicalGeoChapter->id,
                    'question_text' => 'ما الذي يسبب الزلازل؟',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['النشاط البركاني', 'حركة الصفائح التكتونية', 'تغيرات الطقس', 'تيارات المحيط'],
                    'correct_option' => 'حركة الصفائح التكتونية',
                ],
            ];
        }

        // Human Geography questions
        $humanGeoQuestions = [];
        if ($humanGeoChapter) {
            $humanGeoQuestions = [
                [
                    'chapter_id' => $humanGeoChapter->id,
                    'question_text' => 'ما اسم دراسة السكان؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['الديموغرافيا', 'الأنثروبولوجيا', 'علم الاجتماع', 'الإثنوغرافيا'],
                    'correct_option' => 'الديموغرافيا',
                ],
                [
                    'chapter_id' => $humanGeoChapter->id,
                    'question_text' => 'ما هو التحضر؟',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['نمو المدن', 'التنمية الريفية', 'التوسع الزراعي', 'الانحدار الصناعي'],
                    'correct_option' => 'نمو المدن',
                ],
                [
                    'chapter_id' => $humanGeoChapter->id,
                    'question_text' => 'ما العامل الأكثر تأثيراً في توزيع السكان؟',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['المناخ والموارد', 'الحدود السياسية', 'اللغة', 'الدين'],
                    'correct_option' => 'المناخ والموارد',
                ],
            ];
        }

        // Seed all questions
        $allQuestions = array_merge(
            $algebraQuestions,
            $geometryQuestions,
            $physicsQuestions,
            $arabicGrammarQuestions,
            $classicalArabicQuestions,
            $englishGrammarQuestions,
            $shakespeareQuestions,
            $wwiiQuestions,
            $ancientCivQuestions,
            $physicalGeoQuestions,
            $humanGeoQuestions
        );

        foreach ($allQuestions as $index => $question) {
            Question::updateOrCreate(
                [
                    'chapter_id' => $question['chapter_id'],
                    'question_text' => $question['question_text'],
                ],
                $question
            );
        }

        $this->command->info('Questions seeded successfully.');
    }
}

