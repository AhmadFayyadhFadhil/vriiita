<?php

namespace Database\Seeders;

use App\Models\Award;
use App\Models\Capability;
use App\Models\ProfileSetting;
use App\Models\Project;
use App\Models\SectionContent;
use App\Models\TechTool;
use App\Models\Training;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        // Admin account (please change password in /admin/account)
        User::updateOrCreate(
            ['email' => 'admin@vrita.local'],
            [
                'name' => 'Admin VRITA',
                'password' => Hash::make('admin12345'),
            ]
        );

        // Profile & Hero master settings
        if (ProfileSetting::count() === 0) {
            ProfileSetting::create([
                'full_name' => 'VRITA PORTFOLIO',
                'display_name' => 'VRITA',
                'monogram' => 'V',
                'hero_outline_text' => 'CREATIVE DIGITAL PORTFOLIO',
                'is_verified_badge' => true,
                'bio' => 'A detail-oriented digital creator and web enthusiast who enjoys turning ideas into clean, meaningful, and functional digital experiences. Comfortable across web development, visual design, quality assurance, and modern AI-assisted workflows.',
                'location' => 'Indonesia',
                'availability_text' => 'Open for freelance collaborations, internships, and creative digital projects.',
                'email' => 'hello@vrita.local',
                'github_url' => 'https://github.com/username',
                'linkedin_url' => 'https://linkedin.com/in/username',
                'instagram_url' => 'https://instagram.com/username',
                'default_theme' => 'dark',
                'support_badge_enabled' => true,
                'support_badge_label' => 'Buy me a coffee',
                'support_badge_count' => 300,
                'stats' => [
                    ['value' => '15+', 'label' => 'PROJECTS'],
                    ['value' => '8', 'label' => 'CERTIFICATES'],
                    ['value' => '2026', 'label' => 'GRADUATED'],
                ],
                'currently' => [
                    ['title' => 'Building', 'value' => 'Web & digital projects'],
                    ['title' => 'Exploring', 'value' => 'UI/UX & motion design'],
                    ['title' => 'Learning', 'value' => 'Full-stack Laravel & React'],
                ],
                'traits' => [
                    'Problem Solver',
                    'User-Focused',
                    'Detail-Oriented',
                    'Creative Thinker',
                ],
            ]);
        }

        // Section copywriting (zero hardcode)
        $sections = [
            ['section_key' => 'work', 'eyebrow' => 'SELECTED WORK', 'title' => 'Work Gallery', 'subtitle' => "A collection of systems, digital projects, and creative work I've built.", 'cta_label' => 'View More Projects'],
            ['section_key' => 'capabilities', 'eyebrow' => 'MY CAPABILITIES', 'title' => 'What I Can Do', 'subtitle' => 'I combine technical, creative, and problem-solving skills to build clean systems, manage data, and support modern digital workflows.'],
            ['section_key' => 'about', 'eyebrow' => 'ABOUT ME', 'title' => 'Problem Solver. Digital Generalist', 'subtitle' => null],
            ['section_key' => 'awards', 'eyebrow' => 'RECOGNITION', 'title' => 'Awards and Achievements', 'subtitle' => 'A collection of academic and professional recognitions that reflect dedication to excellence.'],
            ['section_key' => 'trainings', 'eyebrow' => 'GROWTH & LEARNING', 'title' => 'Trainings & Workshops', 'subtitle' => 'A collection of trainings, workshops, and seminars that shaped technical and collaborative skills.'],
            ['section_key' => 'projects_technical', 'eyebrow' => 'TECHNICAL PROJECTS', 'title' => 'Systems & Code', 'subtitle' => 'Web applications, management systems, and software projects built to solve real problems.'],
            ['section_key' => 'projects_digital', 'eyebrow' => 'DIGITAL PROJECTS', 'title' => 'Beyond Code', 'subtitle' => 'Creative, visual, content planning, and digital projects outside technical work.'],
            ['section_key' => 'projects_cta', 'eyebrow' => 'HAVE A PROJECT IN MIND?', 'title' => "Let's build something useful.", 'subtitle' => null],
            ['section_key' => 'contact', 'eyebrow' => 'GET IN TOUCH', 'title' => "LET'S WORK TOGETHER", 'subtitle' => 'Looking for the next problem worth solving.'],
        ];

        foreach ($sections as $s) {
            SectionContent::updateOrCreate(['section_key' => $s['section_key']], $s);
        }

        // Featured + Additional Projects
        if (Project::count() === 0) {
            $projects = [
                [
                    'title' => 'Smart Student Attendance & Monitoring System',
                    'slug' => 'smart-student-attendance-system',
                    'category' => 'technical',
                    'summary' => 'Automated student monitoring web app with real-time scanning, instant notification alerts, and exportable administrative reports.',
                    'description' => 'Built to streamline daily attendance tracking and reporting. Includes role-based dashboard, automated logs, and downloadable PDF/Excel summaries.',
                    'framework_badge' => 'LARAVEL + REACT',
                    'tech_icons' => ['React', 'Laravel', 'MySQL', 'Tailwind CSS'],
                    'is_featured' => true,
                    'sort_order' => 1,
                ],
                [
                    'title' => 'Document Tracking & Archive Platform',
                    'slug' => 'document-tracking-platform',
                    'category' => 'technical',
                    'summary' => 'Web-based tracking system to monitor incoming and outgoing documents across departments with full audit history.',
                    'description' => 'Designed to reduce lost paperwork and improve turnaround time using status milestones, search filters, and clean activity logs.',
                    'framework_badge' => 'LARAVEL 12',
                    'tech_icons' => ['Laravel', 'MySQL', 'Blade', 'Tailwind CSS'],
                    'is_featured' => true,
                    'sort_order' => 2,
                ],
                [
                    'title' => 'Interactive Editorial Portfolio CMS',
                    'slug' => 'interactive-editorial-portfolio-cms',
                    'category' => 'technical',
                    'summary' => 'Monochrome dual-theme portfolio powered by a full master CMS admin panel for editing every photo and text dynamically.',
                    'description' => 'Features circular reveal theme switching, 3D coverflow project carousel, typewriter headings, and Sanctum-authenticated admin management.',
                    'framework_badge' => 'REACT + SANCTUM',
                    'tech_icons' => ['React', 'Vite', 'Framer Motion', 'Laravel'],
                    'is_featured' => true,
                    'sort_order' => 3,
                ],
                [
                    'title' => 'Employee Payroll Management System',
                    'slug' => 'employee-payroll-system',
                    'category' => 'technical',
                    'summary' => 'Automated salary calculation, attendance deduction summary, and payslip generation web dashboard.',
                    'description' => 'Streamlines monthly payroll operations with transparent breakdowns and exportable reports.',
                    'framework_badge' => 'PHP / MYSQL',
                    'tech_icons' => ['PHP', 'MySQL', 'JavaScript', 'CSS'],
                    'is_featured' => false,
                    'sort_order' => 4,
                ],
                [
                    'title' => 'Content Planning & Scheduling Kit',
                    'slug' => 'content-planning-scheduling-kit',
                    'category' => 'digital',
                    'summary' => 'Structured editorial calendar, caption framework, and visual moodboard built for consistent brand storytelling.',
                    'description' => 'Helps creators and small brands organize weekly publishing schedules across social platforms with cohesive aesthetics.',
                    'framework_badge' => 'DIGITAL OPS',
                    'tech_icons' => ['Notion', 'Canva', 'Google Workspace'],
                    'is_featured' => true,
                    'sort_order' => 5,
                ],
                [
                    'title' => 'Social Media Visual Content Kit',
                    'slug' => 'social-media-visual-kit',
                    'category' => 'digital',
                    'summary' => 'Cohesive template system covering carousel layouts, story frames, and minimalist highlight covers.',
                    'description' => 'Designed with clean typography and adaptable grid layouts for fast campaign production.',
                    'framework_badge' => 'FIGMA + CANVA',
                    'tech_icons' => ['Figma', 'Canva', 'Typography'],
                    'is_featured' => false,
                    'sort_order' => 6,
                ],
            ];
            foreach ($projects as $p) {
                Project::create($p);
            }
        }

        // Capabilities
        if (Capability::count() === 0) {
            Capability::create([
                'number_label' => '01',
                'title' => 'WEB DEVELOPMENT & QA',
                'description' => 'Designing and building responsive web applications, testing user flows, identifying bugs, and maintaining reliable databases.',
                'icon_name' => 'code',
                'skills' => ['Web Development', 'React', 'Laravel', 'System Testing', 'Database Management', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
                'sort_order' => 1,
            ]);
            Capability::create([
                'number_label' => '02',
                'title' => 'DIGITAL OPERATIONS & CREATIVE',
                'description' => 'Supporting organized digital workflows through documentation, data validation, content planning, and clean visual design.',
                'icon_name' => 'briefcase',
                'skills' => ['Data Management', 'Document Control', 'Online Research', 'Google Workspace', 'Social Media Management', 'Content Design', 'Figma', 'Canva'],
                'sort_order' => 2,
            ]);
        }

        // Tech Tools Grid
        if (TechTool::count() === 0) {
            $tools = [
                ['name' => 'React', 'icon_key' => 'code'],
                ['name' => 'Laravel', 'icon_key' => 'terminal'],
                ['name' => 'JavaScript', 'icon_key' => 'code'],
                ['name' => 'Tailwind', 'icon_key' => 'layout'],
                ['name' => 'MySQL', 'icon_key' => 'database'],
                ['name' => 'Figma', 'icon_key' => 'pen'],
                ['name' => 'Canva', 'icon_key' => 'palette'],
                ['name' => 'Notion', 'icon_key' => 'layers'],
                ['name' => 'Google Suite', 'icon_key' => 'globe'],
            ];
            foreach ($tools as $idx => $t) {
                TechTool::create([
                    'name' => $t['name'],
                    'icon_key' => $t['icon_key'],
                    'sort_order' => $idx + 1,
                ]);
            }
        }

        // Awards
        if (Award::count() === 0) {
            Award::create(['title' => "Dean's Lister", 'issuer' => 'Academic Excellence', 'year' => '2025', 'description' => 'Awarded for consistent high academic performance across semesters.', 'icon_name' => 'award', 'sort_order' => 1]);
            Award::create(['title' => 'Best Capstone Paper', 'issuer' => 'Thesis Recognition', 'year' => '2026', 'description' => 'Recognized for clarity, methodology, and real-world research impact.', 'icon_name' => 'medal', 'sort_order' => 2]);
            Award::create(['title' => 'Best Capstone System', 'issuer' => 'System Excellence', 'year' => '2026', 'description' => 'Awarded for delivering a functional, polished, and impactful software solution.', 'icon_name' => 'trophy', 'sort_order' => 3]);
        }

        // Trainings
        if (Training::count() === 0) {
            Training::create([
                'title' => 'Modern Web Development & AI-Assisted Workflows',
                'organizer' => 'Digital Talent Workshop',
                'date_label' => 'March 2025',
                'description' => 'Hands-on workshop exploring modern frontend architecture, REST APIs, and productive AI-assisted development.',
                'badge_label' => 'CERTIFICATE OF COMPLETION',
                'sort_order' => 1,
            ]);
            Training::create([
                'title' => 'UI/UX Design Foundations & Prototyping',
                'organizer' => 'Creative Design Seminar',
                'date_label' => 'June 2025',
                'description' => 'Focused on typography hierarchy, minimalist grids, interactive prototyping, and usability testing.',
                'badge_label' => 'CERTIFICATE OF PARTICIPATION',
                'sort_order' => 2,
            ]);
            Training::create([
                'title' => 'AI Ideas for Impact Innovation Lab',
                'organizer' => 'Innovation Bootcamp',
                'date_label' => 'November 2025',
                'description' => 'Collaborative sprint turning real-world community problems into validated digital prototypes.',
                'badge_label' => 'MOST PROMISING PROTOTYPE',
                'sort_order' => 3,
            ]);
        }
    }
}
