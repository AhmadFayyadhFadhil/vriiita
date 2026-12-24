import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const LanguageContext = createContext(null)

const TRANSLATIONS = {
  en: {
    // Navbar
    'nav.work': 'WORK',
    'nav.capabilities': 'WHAT I CAN DO',
    'nav.about': 'ABOUT',
    'nav.awards': 'AWARDS',
    'nav.trainings': 'TRAININGS',
    'nav.technical': 'TECHNICAL',
    'nav.digital': 'DIGITAL',
    'nav.hireMe': 'Hire Me',

    // Hero
    'hero.scrollDown': 'Scroll Down',
    'hero.uploadHint': 'Upload portrait photo in /admin → Site Settings',

    // Work Gallery
    'work.eyebrow': 'SELECTED WORK',
    'work.title': 'Work Gallery',
    'work.subtitle': "A collection of systems, digital projects, and creative work I've built.",
    'work.cta': 'View More Projects',
    'work.viewProject': 'View Project',
    'work.empty': 'No featured projects yet. Add or star a project in /admin → Projects.',

    // Capabilities
    'capabilities.eyebrow': 'MY CAPABILITIES',
    'capabilities.title': 'What I Can Do',
    'capabilities.subtitle':
      'I combine technical, creative, and problem-solving skills to build clean systems, manage data, and support modern digital workflows.',

    // About
    'about.eyebrow': 'ABOUT ME',
    'about.title': 'Problem Solver. Digital Generalist',
    'about.downloadResume': 'Download my resume',
    'about.currently': 'Currently',
    'about.education': 'Education Journey',
    'about.trait': 'Trait',
    'about.tapToCycle': 'Tap to cycle',

    // Awards
    'awards.eyebrow': 'RECOGNITION',
    'awards.title': 'Awards and Achievements',
    'awards.subtitle': 'A collection of academic and professional recognitions that reflect dedication to excellence.',
    'awards.viewCert': 'View Certificate',

    // Trainings
    'trainings.eyebrow': 'GROWTH & LEARNING',
    'trainings.title': 'Trainings & Workshops',
    'trainings.subtitle': 'A collection of trainings, workshops, and seminars that shaped technical and collaborative skills.',

    // Contact
    'contact.eyebrow': 'GET IN TOUCH',
    'contact.title': "LET'S WORK TOGETHER",
    'contact.subtitle': 'Looking for the next problem worth solving.',
    'contact.downloadResume': 'Download Resume',
    'contact.sendMessage': 'Send Me a Message',

    // Contact Modal
    'modal.title': 'Send Me a Message',
    'modal.fullName': 'Full Name',
    'modal.fullNamePlaceholder': 'Your name',
    'modal.email': 'Email Address',
    'modal.emailPlaceholder': 'email@example.com',
    'modal.message': 'Message',
    'modal.messagePlaceholder': 'Tell me about your project or idea...',
    'modal.send': 'Send Message',
    'modal.sending': 'Sending...',
    'modal.success': 'Message sent successfully! Thank you for reaching out.',
    'modal.error': 'Failed to send message. Please check your inputs.',

    // Project Detail Modal
    'project.livePreview': 'Live Preview',
    'project.sourceCode': 'Source Code',

    // Projects Subpage
    'projects.backHome': 'Back to Home',
    'projects.techEyebrow': 'TECHNICAL PROJECTS',
    'projects.techTitle': 'Systems & Code',
    'projects.techSubtitle': 'Web applications, management systems, and software projects built to solve real problems.',
    'projects.techEmpty': 'No technical projects yet.',
    'projects.digitalEyebrow': 'DIGITAL PROJECTS',
    'projects.digitalTitle': 'Beyond Code',
    'projects.digitalSubtitle': 'Creative, visual, content planning, and digital projects outside technical work.',
    'projects.digitalEmpty': 'No digital projects yet.',
    'projects.ctaEyebrow': 'HAVE A PROJECT IN MIND?',
    'projects.ctaTitle': "Let's build something useful.",

    // Admin CMS
    'admin.subtitle': 'ADMIN PANEL',
    'admin.tagline': 'Manage all portfolio photos & copywriting',
    'admin.viewSite': 'View Website',
    'admin.nav.dashboard': 'Dashboard',
    'admin.nav.siteSettings': 'Site & Hero',
    'admin.nav.sections': 'Section Copy',
    'admin.nav.about': 'About & Stats',
    'admin.nav.projects': 'Projects',
    'admin.nav.capabilities': 'Capabilities',
    'admin.nav.tools': 'Tools & Icons',
    'admin.nav.awards': 'Awards & Photos',
    'admin.nav.trainings': 'Trainings',
    'admin.nav.lanyard': 'Lanyard Card',
    'admin.nav.messages': 'Messages',
    'admin.nav.account': 'Account',
    'admin.dash.title': 'Dashboard',
    'admin.dash.subtitle': 'Overview of the portfolio content currently live on the public website.',
    'admin.dash.totalProjects': 'Total Projects',
    'admin.dash.awards': 'Awards',
    'admin.dash.trainings': 'Trainings',
    'admin.dash.unreadMessages': 'Unread Messages',
    'admin.dash.quickAccess': 'Quick Access',
    'admin.dash.sc1': 'Change Hero Photo, Name & CV',
    'admin.dash.sc2': 'Edit Section Headings & Copy',
    'admin.dash.sc3': 'Edit Bio, Stats & Trait Card',
    'admin.dash.sc4': 'Add / Manage Featured Projects',
    'admin.saveChanges': 'Save Changes',
    'admin.saving': 'Saving...',
    'admin.add': 'Add',
    'admin.site.title': 'Site & Hero',
    'admin.site.subtitle': 'Manage main identity, hero portrait, outline text, CV, contact & support badge.',
    'admin.sections.title': 'Section Copy',
    'admin.sections.subtitle': 'Edit eyebrow, heading, and subtitle of each section without touching code.',
    'admin.sections.eyebrow': 'Eyebrow (small label)',
    'admin.sections.heading': 'Main Heading',
    'admin.sections.desc': 'Subtitle / Description',
    'admin.sections.ctaLabel': 'CTA Button Label',
    'admin.sections.card.work': 'Section: Work Gallery',
    'admin.sections.card.capabilities': 'Section: What I Can Do',
    'admin.sections.card.about': 'Section: About Me',
    'admin.sections.card.awards': 'Section: Awards & Achievements',
    'admin.sections.card.trainings': 'Section: Trainings & Workshops',
    'admin.sections.card.projects_technical': 'Projects Page: Technical',
    'admin.sections.card.projects_digital': 'Projects Page: Digital',
    'admin.sections.card.projects_cta': 'Projects Page: CTA Banner',
    'admin.sections.card.contact': 'Section: Contact',
    'admin.about.title': 'About & Stats',
    'admin.about.subtitle': 'Edit avatar photo, bio, statistics, currently status, education, and trait card.',
    'admin.about.bioLabel': 'Bio Paragraph',
    'admin.about.verifiedLabel': 'Show blue verified checkmark next to name',
    'admin.about.statsTitle': 'Statistics',
    'admin.about.currentlyTitle': 'Currently Status',
    'admin.about.educationTitle': 'Education Journey',
    'admin.about.traitsLabel': 'Trait Card (1 per line)',
    'admin.about.avatarLabel': 'Round Avatar Photo',
    'admin.projects.title': 'Projects',
    'admin.projects.subtitle': 'Manage Technical & Digital projects. Check Featured to display in the home carousel.',
    'admin.projects.addBtn': 'Add Project',
    'admin.capabilities.title': 'Capabilities',
    'admin.capabilities.subtitle': 'Manage numbered cards (01, 02...) and skill pills in What I Can Do.',
    'admin.tools.title': 'Tools & Icons',
    'admin.tools.subtitle': 'Manage tool icons shown in the What I Can Do grid.',
    'admin.tools.addBtn': 'Add Tool',
    'admin.awards.title': 'Awards & Photos',
    'admin.awards.subtitle': 'Manage awards list and bento collage gallery photos.',
    'admin.awards.addBtn': 'Add Award',
    'admin.awards.galleryTitle': 'Bento Collage Photo Gallery',
    'admin.awards.uploadBtn': 'Upload Photo',
    'admin.trainings.title': 'Trainings',
    'admin.trainings.subtitle': 'Manage workshops, certifications, and event photos.',
    'admin.trainings.addBtn': 'Add Training',
    'admin.messages.title': 'Messages Inbox',
    'admin.messages.subtitle': 'Incoming messages sent by visitors via the public Contact form.',
    'admin.messages.empty': 'No messages yet.',
    'admin.account.title': 'Account Settings',
    'admin.account.subtitle': 'Change admin name, login email, or password.',
    'admin.cancel': 'Cancel',
    'admin.save': 'Save',
    'admin.edit': 'Edit',
    'admin.delete': 'Delete',
    'admin.order': 'Order',
    'admin.active': 'Active (Visible)',
    'admin.hidden': 'Hidden',
    'admin.site.fullName': 'Full Name',
    'admin.site.displayName': 'Navbar Name',
    'admin.site.outlineText': 'Hero Outline Text',
    'admin.site.location': 'Location',
    'admin.site.defaultTheme': 'Default Theme',
    'admin.site.availability': 'Availability / Contact Subtext',
    'admin.site.supportToggle': 'Show floating support badge (left side)',
    'admin.site.supportLabel': 'Label',
    'admin.site.supportCount': 'Counter Number',
    'admin.site.supportUrl': 'Link (Optional)',
    'admin.site.heroPhoto': 'Hero Portrait Photo',
    'admin.site.heroHint': 'Transparent PNG / cutout portrait recommended',
    'admin.site.cvFile': 'CV / Resume File (PDF)',
    'admin.site.pickCv': 'Choose PDF CV file',
    'admin.site.viewCv': 'View current CV',
    'admin.projects.featured': 'Show in Main Carousel (Featured)',
    'admin.projects.modalTitle': 'Title',
    'admin.projects.category': 'Category',
    'admin.projects.summary': 'Short Summary',
    'admin.projects.description': 'Full Description',
    'admin.projects.framework': 'Framework Badge',
    'admin.projects.techTags': 'Tech Tags (comma separated)',
    'admin.projects.thumbnail': 'Thumbnail / Screenshot',
    'admin.tools.name': 'Tool Name',
    'admin.tools.fallback': 'Default Icon (Fallback)',
    'admin.tools.fallbackHint': 'Used automatically if no custom image is uploaded on the right.',
    'admin.tools.customIcon': 'Custom Icon (optional)',
    'admin.awards.caption': 'Caption (optional)',
    'admin.awards.certFile': 'Upload Certificate File (PDF/Image)',
    'admin.trainings.photo': 'Workshop / Event Photo',
    'admin.trainings.organizer': 'Organizer',
    'admin.trainings.date': 'Date (e.g. March 18, 2025)',
    'admin.trainings.badge': 'Badge Label (e.g. CERTIFICATE OF COMPLETION)',
    'admin.messages.new': 'New',
    'admin.messages.markRead': 'Mark Read',
    'admin.messages.markUnread': 'Mark Unread',
    'admin.account.name': 'Name',
    'admin.account.email': 'Login Email',
    'admin.account.newPass': 'New Password (optional)',
    'admin.account.newPassHint': 'Leave blank to keep current password',
    'admin.account.confirmPass': 'Confirm New Password',
    'admin.lanyard.title': 'Lanyard Card',
    'admin.lanyard.subtitle': 'Customize the interactive elastic lanyard ID card shown in the Contact section.',
    'admin.lanyard.enable': 'Show lanyard in Contact section',
    'admin.lanyard.verified': 'Show verified checkmark',
    'admin.lanyard.photo': 'Lanyard Photo (optional)',
    'admin.lanyard.photoHint': 'Falls back to About avatar if empty',
    'admin.lanyard.strapText': 'Strap Text',
    'admin.lanyard.badgeLabel': 'Top Badge Label',
    'admin.lanyard.cardName': 'Card Name',
    'admin.lanyard.cardSubtitle': 'Subtitle / Location',
    'admin.lanyard.cardCode': 'Bottom Code',
    'admin.lanyard.preview': 'Live Elastic Preview',
    'admin.lanyard.dragHint': 'Try dragging & stretching the lanyard card!',
  },
  id: {
    // Navbar
    'nav.work': 'KARYA',
    'nav.capabilities': 'KEAHLIAN',
    'nav.about': 'TENTANG',
    'nav.awards': 'PENGHARGAAN',
    'nav.trainings': 'PELATIHAN',
    'nav.technical': 'TEKNIS',
    'nav.digital': 'DIGITAL',
    'nav.hireMe': 'Hubungi',

    // Hero
    'hero.scrollDown': 'Gulir ke Bawah',
    'hero.uploadHint': 'Upload foto portrait di /admin → Site Settings',

    // Work Gallery
    'work.eyebrow': 'KARYA PILIHAN',
    'work.title': 'Galeri Karya',
    'work.subtitle': 'Kumpulan sistem, proyek digital, dan karya kreatif yang pernah saya buat.',
    'work.cta': 'Lihat Semua Proyek',
    'work.viewProject': 'Lihat Proyek',
    'work.empty': 'Belum ada proyek unggulan. Tambahkan atau centang Featured di /admin → Projects.',

    // Capabilities
    'capabilities.eyebrow': 'KEMAMPUAN SAYA',
    'capabilities.title': 'Yang Bisa Saya Lakukan',
    'capabilities.subtitle':
      'Saya menggabungkan keterampilan teknis, kreatif, dan pemecahan masalah untuk membangun sistem yang rapi, mengelola data, serta mendukung alur kerja digital.',

    // About
    'about.eyebrow': 'TENTANG SAYA',
    'about.title': 'Problem Solver. Digital Generalist',
    'about.downloadResume': 'Unduh CV saya',
    'about.currently': 'Saat Ini',
    'about.education': 'Riwayat Pendidikan',
    'about.trait': 'Karakter',
    'about.tapToCycle': 'Klik untuk ganti',

    // Awards
    'awards.eyebrow': 'PENGAKUAN',
    'awards.title': 'Penghargaan & Prestasi',
    'awards.subtitle': 'Kumpulan penghargaan akademik dan profesional yang mencerminkan dedikasi terhadap kualitas.',
    'awards.viewCert': 'Lihat Sertifikat',

    // Trainings
    'trainings.eyebrow': 'PENGEMBANGAN DIRI',
    'trainings.title': 'Pelatihan & Workshop',
    'trainings.subtitle': 'Kumpulan pelatihan, workshop, dan seminar yang membentuk keterampilan teknis dan kolaborasi.',

    // Contact
    'contact.eyebrow': 'HUBUNGI SAYA',
    'contact.title': 'MARI BEKERJA SAMA',
    'contact.subtitle': 'Siap membantu memecahkan tantangan dan membangun proyek berikutnya.',
    'contact.downloadResume': 'Unduh CV',
    'contact.sendMessage': 'Kirim Pesan',

    // Contact Modal
    'modal.title': 'Kirim Pesan',
    'modal.fullName': 'Nama Lengkap',
    'modal.fullNamePlaceholder': 'Nama kamu',
    'modal.email': 'Alamat Email',
    'modal.emailPlaceholder': 'email@contoh.com',
    'modal.message': 'Pesan',
    'modal.messagePlaceholder': 'Ceritakan proyek atau hal yang ingin kamu diskusikan...',
    'modal.send': 'Kirim Pesan',
    'modal.sending': 'Mengirim...',
    'modal.success': 'Pesan berhasil terkirim! Terima kasih sudah menghubungi.',
    'modal.error': 'Gagal mengirim pesan. Periksa kembali isian kamu.',

    // Project Detail Modal
    'project.livePreview': 'Pratinjau Langsung',
    'project.sourceCode': 'Kode Sumber',

    // Projects Subpage
    'projects.backHome': 'Kembali ke Beranda',
    'projects.techEyebrow': 'PROYEK TEKNIS',
    'projects.techTitle': 'Sistem & Kode',
    'projects.techSubtitle': 'Aplikasi web, sistem manajemen, dan perangkat lunak yang dibangun untuk menyelesaikan masalah nyata.',
    'projects.techEmpty': 'Belum ada proyek teknis.',
    'projects.digitalEyebrow': 'PROYEK DIGITAL',
    'projects.digitalTitle': 'Di Luar Kode',
    'projects.digitalSubtitle': 'Proyek kreatif, visual, perencanaan konten, dan digital di luar pengembangan teknis.',
    'projects.digitalEmpty': 'Belum ada proyek digital.',
    'projects.ctaEyebrow': 'PUNYA IDE PROYEK?',
    'projects.ctaTitle': 'Mari bangun sesuatu yang bermanfaat.',

    // Admin CMS
    'admin.subtitle': 'PANEL ADMIN',
    'admin.tagline': 'Kelola seluruh foto & tulisan portofolio',
    'admin.viewSite': 'Lihat Website',
    'admin.nav.dashboard': 'Dashboard',
    'admin.nav.siteSettings': 'Situs & Hero',
    'admin.nav.sections': 'Teks Section',
    'admin.nav.about': 'Tentang & Statistik',
    'admin.nav.projects': 'Proyek',
    'admin.nav.capabilities': 'Keahlian',
    'admin.nav.tools': 'Tools & Ikon',
    'admin.nav.awards': 'Penghargaan & Foto',
    'admin.nav.trainings': 'Pelatihan',
    'admin.nav.lanyard': 'Kartu Lanyard',
    'admin.nav.messages': 'Pesan Masuk',
    'admin.nav.account': 'Akun',
    'admin.dash.title': 'Dashboard',
    'admin.dash.subtitle': 'Ringkasan konten portofolio yang saat ini tampil di website publik.',
    'admin.dash.totalProjects': 'Total Proyek',
    'admin.dash.awards': 'Penghargaan',
    'admin.dash.trainings': 'Pelatihan',
    'admin.dash.unreadMessages': 'Pesan Belum Dibaca',
    'admin.dash.quickAccess': 'Akses Cepat',
    'admin.dash.sc1': 'Ganti Foto Hero, Nama & CV',
    'admin.dash.sc2': 'Ubah Judul & Teks Section',
    'admin.dash.sc3': 'Edit Bio, Statistik & Kartu Trait',
    'admin.dash.sc4': 'Tambah / Atur Featured Projects',
    'admin.saveChanges': 'Simpan Perubahan',
    'admin.saving': 'Menyimpan...',
    'admin.add': 'Tambah',
    'admin.site.title': 'Situs & Hero',
    'admin.site.subtitle': 'Atur identitas utama, foto portrait hero, teks outline, CV, kontak & badge support.',
    'admin.sections.title': 'Teks Section',
    'admin.sections.subtitle': 'Ubah eyebrow, judul, dan subjudul setiap section tanpa menyentuh kode.',
    'admin.sections.eyebrow': 'Eyebrow (label kecil)',
    'admin.sections.heading': 'Judul Utama',
    'admin.sections.desc': 'Subjudul / Deskripsi',
    'admin.sections.ctaLabel': 'Label Tombol CTA',
    'admin.sections.card.work': 'Section: Galeri Karya',
    'admin.sections.card.capabilities': 'Section: Keahlian',
    'admin.sections.card.about': 'Section: Tentang Saya',
    'admin.sections.card.awards': 'Section: Penghargaan & Prestasi',
    'admin.sections.card.trainings': 'Section: Pelatihan & Workshop',
    'admin.sections.card.projects_technical': 'Halaman Proyek: Teknis',
    'admin.sections.card.projects_digital': 'Halaman Proyek: Digital',
    'admin.sections.card.projects_cta': 'Halaman Proyek: Banner CTA',
    'admin.sections.card.contact': 'Section: Kontak',
    'admin.about.title': 'Tentang & Statistik',
    'admin.about.subtitle': 'Edit foto avatar, bio, statistik, status saat ini, pendidikan, dan kartu trait.',
    'admin.about.bioLabel': 'Paragraf Bio',
    'admin.about.verifiedLabel': 'Tampilkan centang biru di samping nama',
    'admin.about.statsTitle': 'Statistik',
    'admin.about.currentlyTitle': 'Status Saat Ini',
    'admin.about.educationTitle': 'Riwayat Pendidikan',
    'admin.about.traitsLabel': 'Kartu Trait (1 per baris)',
    'admin.about.avatarLabel': 'Foto Avatar Bulat',
    'admin.projects.title': 'Proyek',
    'admin.projects.subtitle': 'Kelola proyek Teknis & Digital. Centang Featured agar tampil di carousel utama.',
    'admin.projects.addBtn': 'Tambah Proyek',
    'admin.capabilities.title': 'Keahlian',
    'admin.capabilities.subtitle': 'Kelola kartu bernomor (01, 02...) dan skill pills di section Keahlian.',
    'admin.tools.title': 'Tools & Ikon',
    'admin.tools.subtitle': 'Kelola ikon tools yang muncul di grid section Keahlian.',
    'admin.tools.addBtn': 'Tambah Tool',
    'admin.awards.title': 'Penghargaan & Foto',
    'admin.awards.subtitle': 'Kelola daftar penghargaan serta foto galeri bento collage.',
    'admin.awards.addBtn': 'Tambah Penghargaan',
    'admin.awards.galleryTitle': 'Galeri Foto Bento Collage',
    'admin.awards.uploadBtn': 'Upload Foto',
    'admin.trainings.title': 'Pelatihan',
    'admin.trainings.subtitle': 'Kelola workshop, sertifikasi, dan foto dokumentasinya.',
    'admin.trainings.addBtn': 'Tambah Pelatihan',
    'admin.messages.title': 'Pesan Masuk',
    'admin.messages.subtitle': 'Pesan masuk dari pengunjung melalui form Kontak di website publik.',
    'admin.messages.empty': 'Belum ada pesan masuk.',
    'admin.account.title': 'Pengaturan Akun',
    'admin.account.subtitle': 'Ganti nama, email login, atau password akun admin.',
    'admin.cancel': 'Batal',
    'admin.save': 'Simpan',
    'admin.edit': 'Edit',
    'admin.delete': 'Hapus',
    'admin.order': 'Urutan',
    'admin.active': 'Aktif (Tampil)',
    'admin.hidden': 'Disembunyikan',
    'admin.site.fullName': 'Nama Lengkap',
    'admin.site.displayName': 'Nama di Navbar',
    'admin.site.outlineText': 'Teks Besar Outline Hero',
    'admin.site.location': 'Lokasi',
    'admin.site.defaultTheme': 'Tema Default',
    'admin.site.availability': 'Availability / Sub-teks Kontak',
    'admin.site.supportToggle': 'Tampilkan floating badge support (kiri layar)',
    'admin.site.supportLabel': 'Label',
    'admin.site.supportCount': 'Angka Counter',
    'admin.site.supportUrl': 'Link (Opsional)',
    'admin.site.heroPhoto': 'Foto Portrait Hero',
    'admin.site.heroHint': 'Disarankan PNG transparan / cutout portrait',
    'admin.site.cvFile': 'File CV / Resume (PDF)',
    'admin.site.pickCv': 'Pilih file PDF CV',
    'admin.site.viewCv': 'Lihat CV saat ini',
    'admin.projects.featured': 'Tampilkan di Carousel Utama (Featured)',
    'admin.projects.modalTitle': 'Judul',
    'admin.projects.category': 'Kategori',
    'admin.projects.summary': 'Ringkasan Singkat',
    'admin.projects.description': 'Deskripsi Lengkap',
    'admin.projects.framework': 'Badge Framework',
    'admin.projects.techTags': 'Tech Tags (pisah koma)',
    'admin.projects.thumbnail': 'Thumbnail / Screenshot',
    'admin.tools.name': 'Nama Tool',
    'admin.tools.fallback': 'Ikon Bawaan (Cadangan)',
    'admin.tools.fallbackHint': 'Dipakai otomatis jika kamu tidak meng-upload gambar custom di sebelah kanan.',
    'admin.tools.customIcon': 'Custom Icon (opsional)',
    'admin.awards.caption': 'Caption (opsional)',
    'admin.awards.certFile': 'Upload File Sertifikat (PDF/Gambar)',
    'admin.trainings.photo': 'Foto Workshop / Event',
    'admin.trainings.organizer': 'Penyelenggara',
    'admin.trainings.date': 'Tanggal (mis. March 18, 2025)',
    'admin.trainings.badge': 'Label Badge (mis. CERTIFICATE OF COMPLETION)',
    'admin.messages.new': 'Baru',
    'admin.messages.markRead': 'Tandai Read',
    'admin.messages.markUnread': 'Tandai Unread',
    'admin.account.name': 'Nama',
    'admin.account.email': 'Email Login',
    'admin.account.newPass': 'Password Baru (opsional)',
    'admin.account.newPassHint': 'Kosongkan jika tidak ingin ganti',
    'admin.account.confirmPass': 'Konfirmasi Password Baru',
    'admin.lanyard.title': 'Kartu Lanyard',
    'admin.lanyard.subtitle': 'Atur foto, teks tali, dan isi kartu ID lanyard elastis di section Kontak.',
    'admin.lanyard.enable': 'Tampilkan lanyard di section Kontak',
    'admin.lanyard.verified': 'Tampilkan centang biru',
    'admin.lanyard.photo': 'Foto Khusus Lanyard (opsional)',
    'admin.lanyard.photoHint': 'Jika kosong otomatis pakai foto avatar About',
    'admin.lanyard.strapText': 'Teks di Tali',
    'admin.lanyard.badgeLabel': 'Label Atas Kartu',
    'admin.lanyard.cardName': 'Nama di Kartu',
    'admin.lanyard.cardSubtitle': 'Subtitle / Lokasi',
    'admin.lanyard.cardCode': 'Kode Bawah',
    'admin.lanyard.preview': 'Preview Interaktif Elastis',
    'admin.lanyard.dragHint': 'Coba tarik & molorkan kartu lanyard-nya!',
  },
}

// Optional auto-map for default English seeded text when switching to Indonesian
const DEFAULT_SEEDED_ID_MAP = {
  'SELECTED WORK': 'KARYA PILIHAN',
  'Work Gallery': 'Galeri Karya',
  "A collection of systems, digital projects, and creative work I've built.": 'Kumpulan sistem, proyek digital, dan karya kreatif yang pernah saya buat.',
  'View More Projects': 'Lihat Semua Proyek',
  'MY CAPABILITIES': 'KEMAMPUAN SAYA',
  'What I Can Do': 'Yang Bisa Saya Lakukan',
  'I combine technical, creative, and problem-solving skills to build clean systems, manage data, and support modern digital workflows.':
    'Saya menggabungkan keterampilan teknis, kreatif, dan pemecahan masalah untuk membangun sistem yang rapi, mengelola data, serta mendukung alur kerja digital.',
  'ABOUT ME': 'TENTANG SAYA',
  'RECOGNITION': 'PENGAKUAN',
  'Awards and Achievements': 'Penghargaan & Prestasi',
  'A collection of academic and professional recognitions that reflect dedication to excellence.':
    'Kumpulan penghargaan akademik dan profesional yang mencerminkan dedikasi terhadap kualitas.',
  'GROWTH & LEARNING': 'PENGEMBANGAN DIRI',
  'Trainings & Workshops': 'Pelatihan & Workshop',
  'A collection of trainings, workshops, and seminars that shaped technical and collaborative skills.':
    'Kumpulan pelatihan, workshop, dan seminar yang membentuk keterampilan teknis dan kolaborasi.',
  'TECHNICAL PROJECTS': 'PROYEK TEKNIS',
  'Systems & Code': 'Sistem & Kode',
  'Web applications, management systems, and software projects built to solve real problems.':
    'Aplikasi web, sistem manajemen, dan perangkat lunak yang dibangun untuk menyelesaikan masalah nyata.',
  'DIGITAL PROJECTS': 'PROYEK DIGITAL',
  'Beyond Code': 'Di Luar Kode',
  'Creative, visual, content planning, and digital projects outside technical work.':
    'Proyek kreatif, visual, perencanaan konten, dan digital di luar pengembangan teknis.',
  'HAVE A PROJECT IN MIND?': 'PUNYA IDE PROYEK?',
  "Let's build something useful.": 'Mari bangun sesuatu yang bermanfaat.',
  'GET IN TOUCH': 'HUBUNGI SAYA',
  "LET'S WORK TOGETHER": 'MARI BEKERJA SAMA',
  'Looking for the next problem worth solving.': 'Siap membantu memecahkan tantangan dan membangun proyek berikutnya.',

  // Profile & About seeded content
  'A detail-oriented digital creator and web enthusiast who enjoys turning ideas into clean, meaningful, and functional digital experiences. Comfortable across web development, visual design, quality assurance, and modern AI-assisted workflows.':
    'Kreator digital dan penggiat web yang teliti serta senang mengubah ide menjadi pengalaman digital yang rapi, bermakna, dan fungsional. Terbiasa dengan pengembangan web, desain visual, quality assurance, serta alur kerja modern berbantuan AI.',
  'Open for freelance collaborations, internships, and creative digital projects.':
    'Terbuka untuk kolaborasi freelance, magang, dan proyek digital kreatif.',
  'PROJECTS': 'PROYEK',
  'CERTIFICATES': 'SERTIFIKAT',
  'GRADUATED': 'LULUS',
  'Building': 'Membangun',
  'Web & digital projects': 'Proyek web & digital',
  'Exploring': 'Mengeksplorasi',
  'UI/UX & motion design': 'Desain UI/UX & animasi',
  'Learning': 'Mempelajari',
  'Full-stack Laravel & React': 'Full-stack Laravel & React',
  'Problem Solver': 'Pemecah Masalah',
  'User-Focused': 'Berfokus pada Pengguna',
  'Detail-Oriented': 'Teliti & Detail',
  'Creative Thinker': 'Pemikir Kreatif',

  // Capabilities seeded content
  'WEB DEVELOPMENT & QA': 'PENGEMBANGAN WEB & QA',
  'Designing and building responsive web applications, testing user flows, identifying bugs, and maintaining reliable databases.':
    'Merancang dan membangun aplikasi web responsif, menguji alur pengguna, menemukan bug, serta menjaga keandalan database.',
  'DIGITAL OPERATIONS & CREATIVE': 'OPERASIONAL DIGITAL & KREATIF',
  'Supporting organized digital workflows through documentation, data validation, content planning, and clean visual design.':
    'Mendukung alur kerja digital yang rapi melalui dokumentasi, validasi data, perencanaan konten, dan desain visual yang bersih.',
  'Web Development': 'Pengembangan Web',
  'System Testing': 'Pengujian Sistem',
  'Database Management': 'Manajemen Database',
  'Data Management': 'Pengelolaan Data',
  'Document Control': 'Kontrol Dokumen',
  'Online Research': 'Riset Online',
  'Social Media Management': 'Manajemen Media Sosial',
  'Content Design': 'Desain Konten',

  // Awards seeded content
  "Dean's Lister": 'Daftar Dekan (Cumlaude)',
  'Academic Excellence': 'Prestasi Akademik',
  'Awarded for consistent high academic performance across semesters.':
    'Diberikan atas pencapaian prestasi akademik tinggi secara konsisten setiap semester.',
  'Best Capstone Paper': 'Makalah Skripsi Terbaik',
  'Thesis Recognition': 'Penghargaan Skripsi',
  'Recognized for clarity, methodology, and real-world research impact.':
    'Diakui atas kejelasan penulisan, metodologi, dan dampak nyata hasil penelitian.',
  'Best Capstone System': 'Sistem Skripsi Terbaik',
  'System Excellence': 'Keunggulan Sistem',
  'Awarded for delivering a functional, polished, and impactful software solution.':
    'Diberikan atas keberhasilan menghadirkan solusi perangkat lunak yang fungsional, rapi, dan berdampak.',

  // Trainings seeded content
  'Modern Web Development & AI-Assisted Workflows': 'Pengembangan Web Modern & Alur Kerja Berbantuan AI',
  'Digital Talent Workshop': 'Workshop Talenta Digital',
  'March 2025': 'Maret 2025',
  'Hands-on workshop exploring modern frontend architecture, REST APIs, and productive AI-assisted development.':
    'Workshop praktik langsung yang membahas arsitektur frontend modern, REST API, dan pengembangan produktif berbantuan AI.',
  'CERTIFICATE OF COMPLETION': 'SERTIFIKAT KELULUSAN',
  'UI/UX Design Foundations & Prototyping': 'Dasar Desain UI/UX & Prototyping',
  'Creative Design Seminar': 'Seminar Desain Kreatif',
  'June 2025': 'Juni 2025',
  'Focused on typography hierarchy, minimalist grids, interactive prototyping, and usability testing.':
    'Berfokus pada hierarki tipografi, grid minimalis, prototyping interaktif, dan pengujian kemudahan penggunaan.',
  'CERTIFICATE OF PARTICIPATION': 'SERTIFIKAT PARTISIPASI',
  'AI Ideas for Impact Innovation Lab': 'Lab Inovasi AI untuk Dampak Nyata',
  'Innovation Bootcamp': 'Bootcamp Inovasi',
  'November 2025': 'November 2025',
  'Collaborative sprint turning real-world community problems into validated digital prototypes.':
    'Sprint kolaboratif untuk mengubah permasalahan nyata menjadi prototipe digital yang tervalidasi.',
  'MOST PROMISING PROTOTYPE': 'PROTOTIPE PALING MENJANJIKAN',
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('vrita_lang')
    return saved === 'id' || saved === 'en' ? saved : 'en'
  })

  useEffect(() => {
    localStorage.setItem('vrita_lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'id' : 'en'))
  }, [])

  const t = useCallback(
    (key) => TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key,
    [lang]
  )

  // Translates known default seeded section copy when in IDN mode; leaves custom admin text untouched
  const tx = useCallback(
    (value, fallbackKey) => {
      if (!value) return t(fallbackKey)
      if (lang === 'id' && DEFAULT_SEEDED_ID_MAP[value]) {
        return DEFAULT_SEEDED_ID_MAP[value]
      }
      return value
    },
    [lang, t]
  )

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, tx }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
