<?php

namespace Database\Seeders;

use App\Models\HomepageBlock;
use App\Services\HomepageService;
use Illuminate\Database\Seeder;

class HomepageSeeder extends Seeder
{
    public function run(): void
    {
        HomepageBlock::query()->delete();

        $blocks = [
            ['type' => 'hero', 'key' => 'badge', 'title' => 'پلتفرم هوشمند سلامت', 'sort_order' => 1],
            ['type' => 'hero', 'key' => 'title', 'title' => 'مراقبت بهتر، نوبت‌دهی آسان‌تر', 'sort_order' => 2],
            [
                'type' => 'hero',
                'key' => 'subtitle',
                'description' => 'بستری یکپارچه برای پزشکان، کلینیک‌ها و بیماران — از رزرو آنلاین نوبت تا مدیریت پرونده، نسخه الکترونیک و مشاوره آنلاین.',
                'sort_order' => 3,
            ],
            ['type' => 'hero', 'key' => 'primary_button', 'button_label' => 'رزرو نوبت آنلاین', 'sort_order' => 4],
            ['type' => 'hero', 'key' => 'secondary_button', 'button_label' => 'پنل پزشکان', 'sort_order' => 5],

            ['type' => 'stat', 'key' => 'doctors', 'value' => '+۱۲۸', 'title' => 'پزشک فعال', 'sort_order' => 1],
            ['type' => 'stat', 'key' => 'patients', 'value' => '+۸,۵۰۰', 'title' => 'بیمار ثبت‌شده', 'sort_order' => 2],
            ['type' => 'stat', 'key' => 'appointments', 'value' => '+۳,۲۰۰', 'title' => 'نوبت ماهانه', 'sort_order' => 3],
            ['type' => 'stat', 'key' => 'satisfaction', 'value' => '۹۸٪', 'title' => 'رضایت بیماران', 'sort_order' => 4],

            ['type' => 'features_section', 'title' => 'امکانات پلتفرم', 'description' => 'همه‌چیز که پزشکان و بیماران برای تجربه‌ای حرفه‌ای نیاز دارند', 'sort_order' => 1],

            ['type' => 'feature', 'icon' => 'calendar', 'title' => 'نوبت‌دهی آنلاین', 'description' => 'رزرو، لغو و تغییر نوبت به‌صورت ۲۴ ساعته با تقویم هوشمند و یادآوری خودکار.', 'sort_order' => 1],
            ['type' => 'feature', 'icon' => 'user', 'title' => 'پروفایل پزشکان', 'description' => 'معرفی تخصص، سوابق، نظرات بیماران و نمایش زمان‌های خالی هر پزشک.', 'sort_order' => 2],
            ['type' => 'feature', 'icon' => 'folder', 'title' => 'پرونده پزشکی', 'description' => 'ثبت سوابق، تشخیص، نسخه و نتایج آزمایش در پرونده الکترونیک امن.', 'sort_order' => 3],
            ['type' => 'feature', 'icon' => 'video', 'title' => 'مشاوره آنلاین', 'description' => 'ویزیت ویدیویی امن بین پزشک و بیمار بدون نیاز به مراجعه حضوری.', 'sort_order' => 4],
            ['type' => 'feature', 'icon' => 'prescription', 'title' => 'نسخه الکترونیک', 'description' => 'صدور و پیگیری نسخه دیجیتال با کد رهگیری و اتصال به داروخانه‌های طرف قرارداد.', 'sort_order' => 5],
            ['type' => 'feature', 'icon' => 'chart', 'title' => 'گزارش و آمار', 'description' => 'داشبورد تحلیلی برای پزشکان و مدیران کلینیک با نمودارهای عملکرد و درآمد.', 'sort_order' => 6],

            ['type' => 'steps_section', 'title' => 'چگونه کار می‌کند؟', 'description' => 'در سه قدم ساده به پزشک مورد نظر خود دسترسی پیدا کنید', 'sort_order' => 1],

            ['type' => 'step', 'value' => '۱', 'title' => 'جستجوی پزشک', 'description' => 'بر اساس تخصص، شهر، بیمه یا امتیاز، پزشک مناسب را پیدا کنید.', 'sort_order' => 1],
            ['type' => 'step', 'value' => '۲', 'title' => 'انتخاب زمان', 'description' => 'از بین زمان‌های آزاد، نوبت مناسب را انتخاب و تأیید کنید.', 'sort_order' => 2],
            ['type' => 'step', 'value' => '۳', 'title' => 'ویزیت حضوری یا آنلاین', 'description' => 'در زمان مقرر به مطب مراجعه کنید یا از طریق ویدیو مشاوره بگیرید.', 'sort_order' => 3],

            [
                'type' => 'cta',
                'title' => 'پزشک هستید؟ به دکترپلاس بپیوندید',
                'description' => 'مطب خود را دیجیتال کنید، نوبت‌ها را مدیریت کنید و بیماران بیشتری جذب کنید.',
                'button_label' => 'ثبت‌نام پزشکان',
                'sort_order' => 1,
            ],
        ];

        foreach ($blocks as $block) {
            HomepageBlock::query()->create($block);
        }

        app(HomepageService::class)->clearCache();
    }
}
