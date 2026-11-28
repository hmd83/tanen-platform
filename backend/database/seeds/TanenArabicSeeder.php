<?php

use Illuminate\Database\Seeder;
use App\Language;
use App\Translation;

class TanenArabicSeeder extends Seeder
{
    /**
     * Seed Arabic language entry and core taxonomy translations
     * (hive types, hive type groups, bee races, sensor types, and standard Beep v2 checklist items).
     *
     * @return void
     */
    public function run()
    {
        $ar = Language::firstOrCreate(
            ['twochar' => 'ar'],
            [
                'name'         => 'العربية',
                'name_english' => 'Arabic',
                'icon'         => 'ar',
                'abbreviation' => 'ar_ae',
            ]
        );

        // Rebrand 'beep' sensor category label to 'TanenBase' across all active languages
        foreach (Language::all() as $lang) {
            Translation::updateOrCreate(
                ['language_id' => $lang->id, 'name' => 'beep', 'type' => 'category'],
                ['translation' => 'TanenBase']
            );
        }

        $translations = [
            // Hive type groups
            'traditional'            => 'تقليدي',
            'modern'                 => 'حديث',
            'mating_hive'            => 'نويات التلقيح',

            // Traditional hive types
            'skep'                   => 'سلة قش (Skep)',
            'mud_or_clay'            => 'خلية طينية أو فخارية',
            'log'                    => 'جذع شجرة (خلية بلدية)',

            // Modern hive types
            'langstroth'             => 'لانجستروث (Langstroth)',
            'dadant'                 => 'دادانت (Dadant)',
            'top-bar'                => 'خلية الشرائح العلوية (Top-bar / كينية)',
            'flow_hive'              => 'فلو هايف (Flow Hive)',
            'warre'                  => 'واري (Warré)',
            'spaarkast'              => 'سباركاست (Spaarkast)',
            'segeberger'             => 'زيغبيرغر (Segeberger)',
            'simplex'                => 'سيمبلكس (Simplex)',
            'william_broughton_carr' => 'ويليام بروتون كار (WBC)',
            'bs_improved_national'   => 'الخلية الوطنية البريطانية (BS National)',
            'commercial'             => 'خلية تجارية (Commercial)',
            'charles_nash_abbott'    => 'تشارلز ناش أبوت (CNA)',
            'dartington_long_deep'   => 'دارتينغتون الطويلة العميقة',
            'beehaus'                => 'بيهاوس (Beehaus)',
            'long_box'               => 'الصندوق الطويل (Long Box)',
            'perone'                 => 'بيروني (Perone)',
            'kempisch'               => 'كيمبيش (Kempisch)',
            'decoy_hive'             => 'خلية اصطياد طرود',
            'observation_hive'       => 'خلية مراقبة زجاجية',
            'einraumbeute'           => 'خلية الغرفة الواحدة (Einraumbeute)',
            'zander'                 => 'زاندر (Zander)',
            'golzbeute'              => 'غولتسبويته (Golzbeute)',
            'nucleus_box'            => 'صندوق طرد / نواة (6 إطارات)',
            'three_frames'           => 'نواة ثلاث إطارات',
            'custom'                 => 'مخصص (أخرى)',
            'deutsch_normalmass'     => 'المقاس الألماني القياسي (DNM)',

            // Mating hives
            'apidea'                 => 'نواة تلقيح أبيديا (Apidea)',
            'miniplus'               => 'نواة تلقيح ميني بلس (Miniplus)',

            // Bee races (subspecies)
            'african'                => 'النحل الأفريقي (Apis mellifera scutellata)',
            'africanized'            => 'النحل الأفريقي الهجين (Africanized)',
            'asiatic'                => 'النحل الآسيوي (Apis cerana)',
            'buckfast'               => 'نحل البكفاست (Buckfast)',
            'carnica'                => 'النحل الكرنيولي (Carnica)',
            'caucasica'              => 'النحل القوقازي (Caucasian)',
            'european_dark'          => 'النحل الأوروبي الأسود (Apis mellifera mellifera)',
            'hybrid'                 => 'هجين',
            'italian'                => 'النحل الإيطالي (Italian / Ligustica)',
            'koschevnikovi'          => 'نحل كوشيفنيكوفي (Apis koschevnikovi)',
            'other'                  => 'أخرى',

            // Sensor types
            'beep'                   => 'TanenBase',
            'hiveeyes'               => 'Hiveeyes',

            // Standard inspection checklist items
            'bee_colony'             => 'طائفة النحل',
            'brood'                  => 'الحضنة',
            'status'                 => 'الحالة',
            'eggs'                   => 'بيض',
            'larvae'                 => 'يرقات',
            'pupae'                  => 'عذارى (حضنة مغلقة)',
            'all_stages'             => 'جميع المراحل',
            'size'                   => 'الحجم / القوة',
            'frames_with_bees'       => 'إطارات مغطاة بالنحل',
            'queen'                  => 'الملكة',
            'presence'               => 'وجود الملكة',
            'cells'                  => 'بيوت ملكية',
            'queen_cup'              => 'كؤوس ملكية',
            'number'                 => 'العدد',
            'removed_all'            => 'تمت إزالة الكل',
            'swarm_cell'             => 'بيوت تطريد',
            'supercedure_cell'       => 'بيوت إحلال',
            'emergency_cell'         => 'بيوت طوارئ',
            'amount_removed_cells'   => 'البيوت المُزالة',
            'remaining_cells'        => 'البيوت المتبقية',
            'notes'                  => 'ملاحظة',
            'introduction'           => 'إدخال ملكة',
            'reason'                 => 'السبب الرئيسي',
            'original_queen_bee_was_intentionally_removed' => 'تمت إزالة الملكة الأصلية عمداً',
            'original_queen_bee_was_missing'               => 'كانت الملكة الأصلية مفقودة',
            'queen_bee_improvement'  => 'تحسين السلالة / الملكة',
            'method'                 => 'الطريقة',
            'queen_cage'             => 'قفص ملكات',
            'queen_cell'             => 'بيت ملكي',
            'splitting_colony'       => 'تقسيم الطائفة',
            'colony_split'           => 'تم تقسيم الطائفة',
            'uniting_colonies'       => 'ضم الطوائف',
            'colony_united'          => 'تم ضم الطائفة',
            '(news)paper method'     => 'طريقة ورق الجرائد',
            'united_hive_name'       => 'اسم الخلية المضمومة معها',
            'loss'                   => 'الفقد / الخسارة',
            'dead_bees'              => 'نحل ميت',
            'count_of_dead_bees'     => 'عدد النحل الميت',
            'type'                   => 'النوع',
            'drones'                 => 'ذكور',
            'worker_bees'            => 'شغالات',
            'location'               => 'الموقع',
            'in_hive'                => 'داخل الخلية',
            'below_hive'             => 'أسفل الخلية',
            'in_front_of_hive'       => 'أمام الخلية',
            'colony_loss'            => 'فقدان الطائفة',
            'food'                   => 'الغذاء',
            'stock'                  => 'المخزون',
            'honey'                  => 'عسل',
            'number_of_frames'       => 'عدد الإطارات',
            'pollen'                 => 'حبوب اللقاح',
            'feeding'                => 'التغذية',
            'pollen_substitute'      => 'بديل حبوب اللقاح',
            'inverted_beet_sugar_syrup' => 'شراب سكر البنجر المحوّل',
            'frames_with_nectar'     => 'إطار/إطارات رحيق',
            'fondant'                => 'عجينة سكرية (كاندي)',
            'beet_sugar'             => 'سكر البنجر',
            'frames_with_honey'      => 'إطار/إطارات عسل',
            'high_fructose_corn_syrup' => 'شراب الذرة عالي الفركتوز (HFCS)',
            'sucrose_solution'       => 'محلول سكري (سكروز)',
            'amount_volume'          => 'الكمية (الحجم)',
            'amount_weight'          => 'الكمية (الوزن)',
            'concentration'          => 'التركيز',
            'disorder'               => 'الأمراض والآفات',
            'varroa'                 => 'الفاروا',
            'count'                  => 'التعداد',
            'in_drone_brood'         => 'في حضنة الذكور',
            'dislodged_sugar'        => 'طريقة السكر البودرة',
            'dislodged_alcohol'      => 'طريقة الغسل بالكحول',
            'natural_fall'           => 'التساقط الطبيعي',
            'dislodged_soapy_water'  => 'طريقة الماء والصابون',
            'treatment'              => 'العلاج',
            'remedy'                 => 'المستحضر / العلاج',
            'non_chemical'           => 'غير كيميائي',
            'heat_treatment'         => 'المعالجة الحرارية',
            'drone_brood_removal'    => 'إزالة حضنة الذكور',
            'essential_oil'          => 'زيوت عطرية',
            'brood_interruption'     => 'قطع الحضنة',
            'powdered_sugar'         => 'سكر بودرة',
            'chemical'               => 'كيميائي',
            'hiveclean_bienenwohl_beevital' => 'Hiveclean / Bienenwohl / Beevital',
            'flumethrin_containing'  => 'مستحضر فلوميثرين (Flumethrin)',
            'thymol_containing'      => 'مستحضر الثيمول (Thymol)',
            'coumaphos_containing'   => 'مستحضر كومافوس (Coumaphos)',
            'tau_fluvalinate_containing' => 'مستحضر تاو-فلوفالينات',
            'amitraz_containing'     => 'مستحضر أميتراز (Amitraz)',
            'oxalic_acid'            => 'حمض الأوكساليك (Oxalic acid)',
            'formic_acid'            => 'حمض الفورميك (Formic acid)',
            'apistan'                => 'أبيستان (Apistan)',
            'lactic_acid'            => 'حمض اللاكتيك (Lactic acid)',
            'other'                  => 'أخرى',
            'production'             => 'الإنتاج',
            'amount'                 => 'الكمية',
            'frame_with_honey_left'  => 'إطارات العسل المتبقية',
        ];

        foreach ($translations as $name => $text) {
            Translation::updateOrCreate(
                ['language_id' => $ar->id, 'name' => $name, 'type' => 'category'],
                ['translation' => $text]
            );
        }
    }
}
