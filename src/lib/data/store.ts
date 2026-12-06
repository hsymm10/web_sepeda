import type { PopularCategory, Product, ServiceItem } from '../types';

export const STORE_PHONE_NUMBER = '628161918515';

export const products: Product[] = [
	{
		id: 1,
		name: 'Polygon Siskiu T7 Full-Suspension Trail MTB',
		category: 'sepeda',
		type: 'Sepeda Gunung (MTB)',
		price: 18500000,
		originalPrice: 20500000,
		discount: '10%',
		rating: '4.9 · 1rb+ Terjual',
		badge: 'Best Seller',
		image: '/images/mtb_bike.png',
		specs: {
			Frame: 'ALX Trail Alloy 135mm Travel',
			Fork: 'RockShox Recon Silver RL 140mm',
			'Rear Shock': 'RockShox Deluxe Plus Select+',
			Groupset: 'Shimano Deore M6100 1x12 Speed',
			Brakes: 'Tektro HD-M735 Hydraulic Disc',
			Wheelset: 'Entity XL2 Disc 29 Inch'
		},
		description:
			'Sepeda gunung full-suspension tangguh dirancang khusus untuk menguji adrenalin di medan off-road, singletrack, hingga turunan curam dengan kenyamanan maksimal.'
	},
	{
		id: 2,
		name: 'Specialized Tarmac SL7 Expert Carbon Road Bike',
		category: 'sepeda',
		type: 'Sepeda Balap (Road)',
		price: 34500000,
		originalPrice: 38000000,
		discount: '9%',
		rating: '5.0 · 500+ Terjual',
		badge: 'Premium',
		image: '/images/road_bike.png',
		specs: {
			Frame: 'FACT 10r Carbon Aerodynamic',
			Fork: 'FACT Carbon 12x100mm Thru-Axle',
			Groupset: 'Shimano Ultegra Di2 R8170 12-Speed',
			Wheelset: 'Roval C38 Carbon Tubeless Ready',
			Weight: '7.2 kg (Superlight)'
		},
		description:
			'Sepeda balap jalan raya kencang dengan aerodinamis kelas dunia. Bobot sangat ringan untuk performa pendakian dan sprint maksimal.'
	},
	{
		id: 3,
		name: 'United Trifold 11 Speed Folding Bike',
		category: 'sepeda',
		type: 'Sepeda Lipat',
		price: 7800000,
		originalPrice: 8500000,
		discount: '8%',
		rating: '4.8 · 2rb+ Terjual',
		badge: 'Populer',
		image: '/images/road_bike.png',
		specs: {
			Frame: 'Alloy Compact Folding Frame',
			Drivetrain: 'Shimano Alfine 11-Speed Internal Gear',
			Wheelset: '16 Inch Alloy Double Wall',
			Brakes: 'V-Brake Tektro Performance'
		},
		description:
			'Sepeda lipat praktis 3 lipatan ringkas cocok untuk komuter perkotaan, mudah dimasukkan ke bagasi mobil atau MRT.'
	},
	{
		id: 4,
		name: 'Groupset Shimano Deore XT M8100 1x12 Speed Complete',
		category: 'sparepart',
		type: 'Drivetrain & Shift',
		price: 5200000,
		originalPrice: 5800000,
		discount: '10%',
		rating: '4.9 · 1.5rb+ Terjual',
		badge: 'Original 100%',
		image: '/images/hero_banner.png',
		specs: {
			Shifter: 'SL-M8100-R 12-Speed Rapidfire Plus',
			'Rear Derailleur': 'RD-M8100-SGS Shadow RD+',
			Cassette: 'CS-M8100 10-51T Hyperglide+',
			Crankset: 'FC-M8100-1 32T Hollowtech II'
		},
		description:
			'Groupset presisi tinggi untuk upgrade performa operan gigi sepeda MTB Anda. Perpindahan rantai sangat halus di segala medan.'
	},
	{
		id: 5,
		name: 'Wheelset Roval Rapide CLX Carbon Disc Brake',
		category: 'sparepart',
		type: 'Wheelset & Hub',
		price: 14200000,
		originalPrice: 15500000,
		discount: '8%',
		rating: '5.0 · 300+ Terjual',
		badge: 'Limited',
		image: '/images/road_bike.png',
		specs: {
			'Rim Depth': 'Front 51mm / Rear 60mm',
			'Rim Width': 'Internal 21mm',
			Hub: 'Roval AeroHub DT Swiss EXP Internals',
			'Brake Type': 'Centerlock Disc Brake'
		},
		description:
			'Velg balap carbon kelas dunia dengan stabilitas angin samping luar biasa dan akselerasi responsif.'
	},
	{
		id: 6,
		name: 'Helm Sepeda Cairbull Aero Cycling Helmet with Visor',
		category: 'aksesoris',
		type: 'Safety Gear',
		price: 650000,
		originalPrice: 750000,
		discount: '13%',
		rating: '4.7 · 800+ Terjual',
		badge: 'Hot Deal',
		image: '/images/hero_banner.png',
		specs: {
			Material: 'EPS Foam + Polycarbonate Shell',
			Ventilation: '18 Air Vents Channel',
			Feature: 'Magnetic Visor UV400 Protection',
			Weight: '260g'
		},
		description:
			'Helm sepeda aerodinamis ringan dengan visor magnetik anti-silau UV400. Perlindungan maksimal dan sirkulasi udara dingin.'
	},
	{
		id: 7,
		name: 'Rantai Sepeda KMC X12 Ti-N Gold 12 Speed',
		category: 'sparepart',
		type: 'Drivetrain',
		price: 750000,
		originalPrice: 850000,
		discount: '11%',
		rating: '4.9 · 2.5rb+ Terjual',
		badge: 'Original',
		image: '/images/mtb_bike.png',
		specs: {
			Compatibility: 'Shimano / SRAM 12-Speed',
			Coating: 'Titanium Nitride Gold Anti-Rust',
			Links: '126 Links + MissingLink Included'
		},
		description:
			'Rantai emas 12 speed pelapis Titanium Nitride yang sangat awet, anti-karat, serta mempercantik penampilan drivetrain sepeda Anda.'
	},
	{
		id: 8,
		name: 'Lampu Sepeda Depan Belakang USB Rechargeable 1000 Lumens',
		category: 'aksesoris',
		type: 'Lighting & Safety',
		price: 280000,
		originalPrice: 350000,
		discount: '20%',
		rating: '4.8 · 3rb+ Terjual',
		badge: 'Promo',
		image: '/images/hero_banner.png',
		specs: {
			Brightness: '1000 Lumens Ultra Bright LED',
			Battery: '4000mAh Lithium Rechargeable',
			Waterproof: 'IPX6 Heavy Rainproof'
		},
		description:
			'Set lampu sepeda LED terang untuk gowes malam hari. Tahan air hujan deras dan baterai awet hingga 12 jam pemakaian.'
	}
];

export const servicesData: ServiceItem[] = [
	{
		id: 1,
		title: 'Bike Fitting Profesional',
		badge: 'Presisi & Ergonomis',
		image: '/images/mtb_bike.png',
		shortDesc: 'Penyesuaian posisi sadel, stang, & geometri frame agar gowes tanpa nyeri.',
		price: 'Rp 350.000',
		estimatedTime: '60 - 90 Menit',
		details: [
			'Pengukuran tinggi badan, inseam, & jangkauan lengan laser.',
			'Penyetelan tinggi sadel, setback, & kemiringan sadel.',
			'Penyesuaian tinggi stem stang & rotasi kleat sepatu.',
			'Uji coba kenyamanan di atas static trainer.'
		]
	},
	{
		id: 2,
		title: 'Servis & Tune-Up Total',
		badge: 'Garansi Performa',
		image: '/images/road_bike.png',
		shortDesc: 'Pembersihan rantai ultrasonik, bleeding rem hidrolik, & penyetelan RD/FD.',
		price: 'Rp 250.000',
		estimatedTime: '2 - 3 Jam',
		details: [
			'Pembersihan rantai & sproket dengan cairan degreaser ultrasonik.',
			'Penyetelan kawat/wire operan gigi RD & FD hingga sangat presisi.',
			'Bleeding & isi ulang minyak rem hidrolik Mineral/DOT.',
			'Pengecekan tekanan angin ban & truing velg ringan.'
		]
	},
	{
		id: 3,
		title: 'Rakit Sepeda Kustom',
		badge: 'Impian Goweser',
		image: '/images/hero_banner.png',
		shortDesc: 'Pilih sendiri frame, groupset, wheelset, & komponen sesuai preferensi Anda.',
		price: 'Rp 450.000',
		estimatedTime: '1 - 2 Hari',
		details: [
			'Perakitan dari frame mentah hingga menjadi sepeda utuh.',
			'Pemasangan BB (Bottom Bracket) & headset presisi torque wrench.',
			'Internal cable routing rapi & pemotongan selang hidrolik.',
			'Gratis servis gratis 3x setelah perakitan.'
		]
	},
	{
		id: 4,
		title: 'Overhaul Suspensi & Fork',
		badge: 'Khusus MTB',
		image: '/images/mtb_bike.png',
		shortDesc: 'Ganti oli fork, seal wiper, dan tuning rebound suspensi udara/coil.',
		price: 'Rp 300.000',
		estimatedTime: '3 - 4 Jam',
		details: [
			'Pembongkaran lowering leg fork & rear shock.',
			'Pembersihan stanchion & penggantian wiper seal original.',
			'Pengisian oli suspensi FOX / RockShox grade tinggi.',
			'Penyetelan SAG & pressure udara sesuai bobot pengendara.'
		]
	},
	{
		id: 5,
		title: 'Wheel Truing & Setel Jari-Jari',
		badge: 'Presisi Velg',
		image: '/images/road_bike.png',
		shortDesc: 'Meluruskan velg oleng, penyetelan tension spoke merata, dan cek hub bearing.',
		price: 'Rp 150.000',
		estimatedTime: '45 - 60 Menit',
		details: [
			'Pengecekan kelurusan lateral & radial velg dengan truing stand presisi.',
			'Pengukuran ketegangan jari-jari menggunakan spoke tension meter.',
			'Penggantian nipple atau jari-jari yang aus/patah (opsional).',
			'Pengecekan kelancaran putaran hub & freehub.'
		]
	},
	{
		id: 6,
		title: 'Cuci Detailing & Coating Frame',
		badge: 'Kilap Maksimal',
		image: '/images/hero_banner.png',
		shortDesc: 'Pencucian menyeluruh bebas karat, pelumasan dry/wet lube, & proteksi cat frame.',
		price: 'Rp 200.000',
		estimatedTime: '1 - 2 Jam',
		details: [
			'Pencucian frame, fork, dan wheelset dengan sampo pH netral aman untuk carbon.',
			'Pembersihan kerak oli di cassette, chainring, dan pulley RD.',
			'Aplikasi pelindung cat hydrophobic coating agar debu & lumpur tidak menempel.',
			'Pelumasan ulang rantai menggunakan chain lube premium.'
		]
	}
];

export const popularCategories: PopularCategory[] = [
	{ label: 'Sepeda MTB', iconClass: 'ri-riding-line', category: 'sepeda' },
	{ label: 'Road Bike', iconClass: 'ri-speed-up-line', category: 'sepeda' },
	{ label: 'Sepeda Lipat', iconClass: 'ri-treasure-map-line', category: 'sepeda' },
	{ label: 'Drivetrain', iconClass: 'ri-settings-4-line', category: 'sparepart' },
	{ label: 'Ban & Velg', iconClass: 'ri-disc-line', category: 'sparepart' },
	{ label: 'Helm Safety', iconClass: 'ri-shield-user-line', category: 'aksesoris' },
	{ label: 'Lampu LED', iconClass: 'ri-lightbulb-line', category: 'aksesoris' },
	{ label: 'Tools & Pompa', iconClass: 'ri-tools-line', category: 'sparepart' },
	{ label: 'Sadel & Pedal', iconClass: 'ri-heart-pulse-line', category: 'sparepart' },
	{ label: 'Apparel & Jersey', iconClass: 'ri-t-shirt-line', category: 'aksesoris' },
	{ label: 'Bottle & Cage', iconClass: 'ri-cup-line', category: 'aksesoris' },
	{ label: 'Oli & Pelumas', iconClass: 'ri-drop-line', category: 'sparepart' }
];

export const brandPartners: string[] = [
	'SHIMANO',
	'POLYGON',
	'UNITED',
	'SPECIALIZED',
	'SRAM',
	'ROCKSHOX',
	'MARIN',
	'TERN',
	'BROOKS',
	'SCHWALBE',
	'MAXXIS',
	'CONTINENTAL',
	'CAMPAGNOLO',
	'FOX RACING',
	'OAKLEY',
	'GIRO'
];

