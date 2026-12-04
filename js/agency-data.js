(function () {
  const DEFAULT_DATA = {
    heroConfig: {
      mode: 'portrait', // 'portrait' | 'video' | 'slideshow'
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-a-dark-studio-39878-large.mp4',
      videoPoster: 'assets/founder-adama-jobe-hero-light.jpg',
      slideshowImages: [
        'assets/founder-adama-jobe-hero.jpg',
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=80'
      ]
    },
    models: [
      {
        slug: 'elena-v',
        name: 'Elena V.',
        division: 'women',
        boardLabel: 'WOMEN / MAIN BOARD',
        heightCm: 179,
        specs: {
          Height: '179 cm / 5\'10.5"',
          Bust: '81 cm',
          Waist: '60 cm',
          Hips: '89 cm',
          Shoes: '39 EU',
          Eyes: 'Dark Brown',
          Hair: 'Black',
          Availability: 'Available'
        },
        hair: 'Black',
        eyes: 'Brown',
        availability: 'Available',
        primaryImg: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
        bio: 'Represented globally by THE BOARD MODEL MANAGEMENT. Elena commands architectural silhouettes and stark monochrome studio work across Paris, Milan, and London.',
        credits: ['Milan Fashion Week AW26', 'Paris Haute Couture Presentation', 'Noir Studio Campaign'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85', caption: 'Studio Portrait — Paris' },
            { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85', caption: 'Sculptural Close-Up — Milan' },
            { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85', caption: 'Runway Tailoring — AW26' },
            { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85', caption: 'Editorial Silhouette — London' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digital — Headshot (Paris)' },
            { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digital — Three-Quarter' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85', caption: 'Maison Monochrome — AW26 Campaign' },
            { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85', caption: 'Atelier Capsule — Global Print' }
          ],
          videos: [
            { src: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-a-dark-studio-39878-large.mp4', poster: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80', caption: 'Paris Studio Motion Reel — AW26' },
            { src: 'https://assets.mixkit.co/videos/preview/mixkit-woman-walking-on-a-fashion-runway-39875-large.mp4', poster: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80', caption: 'Milan Runway Walk — Finale' }
          ]
        }
      },
      {
        slug: 'amara-o',
        name: 'Amara O.',
        division: 'women',
        boardLabel: 'WOMEN / MAIN BOARD',
        heightCm: 181,
        specs: {
          Height: '181 cm / 5\'11"',
          Bust: '80 cm',
          Waist: '59 cm',
          Hips: '88 cm',
          Shoes: '40 EU',
          Eyes: 'Brown',
          Hair: 'Black',
          Availability: 'In Town'
        },
        hair: 'Black',
        eyes: 'Brown',
        availability: 'In Town',
        primaryImg: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
        bio: 'Known for razor-sharp bone structure and effortless runway presence, Amara anchors luxury eveningwear and global beauty campaigns.',
        credits: ['Paris Fashion Week Opening', 'Vogue Editorial Feature', 'London Luxury Beauty'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1200&q=85', caption: 'Monochrome Studio — London' },
            { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85', caption: 'Editorial Movement — Paris' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digital — Studio Daylight' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85', caption: 'Global Eyewear & Beauty — AW26' }
          ],
          videos: [
            { src: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-a-dark-studio-39878-large.mp4', poster: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=80', caption: 'London Beauty Motion Study' }
          ]
        }
      },
      {
        slug: 'camille-d',
        name: 'Camille D.',
        division: 'women',
        boardLabel: 'WOMEN / MAIN BOARD',
        heightCm: 177,
        specs: {
          Height: '177 cm / 5\'9.5"',
          Bust: '82 cm',
          Waist: '61 cm',
          Hips: '89 cm',
          Shoes: '38 EU',
          Eyes: 'Green',
          Hair: 'Brown',
          Availability: 'Available'
        },
        hair: 'Brown',
        eyes: 'Green',
        availability: 'Available',
        primaryImg: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80',
        bio: 'Paris-based editorial specialist combining classic French poise with contemporary avant-garde styling.',
        credits: ['Paris Showroom Exclusive', 'Atelier Monochrome Lookbook', 'Milan Ready-to-Wear'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85', caption: 'Editorial Look — Paris' },
            { src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85', caption: 'Runway Backstage — Milan' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85', caption: 'Polaroid — Full Length' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85', caption: 'Resort Capsule — Print' }
          ],
          videos: []
        }
      },
      {
        slug: 'freya-l',
        name: 'Freya L.',
        division: 'women',
        boardLabel: 'WOMEN / MAIN BOARD',
        heightCm: 180,
        specs: {
          Height: '180 cm / 5\'11"',
          Bust: '83 cm',
          Waist: '61 cm',
          Hips: '90 cm',
          Shoes: '40 EU',
          Eyes: 'Blue',
          Hair: 'Blonde',
          Availability: 'Available'
        },
        hair: 'Blonde',
        eyes: 'Blue',
        availability: 'Available',
        primaryImg: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80',
        bio: 'Nordic poise meets stark architectural tailoring. Regular fixture on London and Milan runways.',
        credits: ['Milan Runway Exclusive', 'Scandinavian Luxury Knitwear', 'London Editorial'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85', caption: 'Monochrome Study — London' },
            { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85', caption: 'Studio Close-Up — Milan' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digitals — Profile' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85', caption: 'Winter Outerwear Campaign' }
          ],
          videos: []
        }
      },
      {
        slug: 'marcus-k',
        name: 'Marcus K.',
        division: 'men',
        boardLabel: 'MEN / MAIN BOARD',
        heightCm: 189,
        specs: {
          Height: '189 cm / 6\'2.5"',
          Chest: '96 cm',
          Waist: '76 cm',
          Hips: '94 cm',
          Shoes: '44 EU',
          Eyes: 'Brown',
          Hair: 'Brown',
          Availability: 'Available'
        },
        hair: 'Brown',
        eyes: 'Brown',
        availability: 'Available',
        primaryImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80',
        bio: 'International runway and luxury tailoring specialist on THE BOARD Men\'s Division. Available for direct bookings in London, Milan, and Paris.',
        credits: ['Milan Menswear AW26', 'Savile Row Tailoring Campaign', 'Paris Menswear Presentation'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85', caption: 'Portrait — London Studio' },
            { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85', caption: 'Monochrome Study — Milan' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digital — Headshot' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85', caption: 'Menswear Tailoring AW26' }
          ],
          videos: [
            { src: 'https://assets.mixkit.co/videos/preview/mixkit-man-in-a-black-suit-posing-in-a-studio-39879-large.mp4', poster: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80', caption: 'Savile Row Tailoring Motion Film' }
          ]
        }
      },
      {
        slug: 'julian-r',
        name: 'Julian R.',
        division: 'men',
        boardLabel: 'MEN / MAIN BOARD',
        heightCm: 187,
        specs: {
          Height: '187 cm / 6\'1.5"',
          Chest: '94 cm',
          Waist: '74 cm',
          Hips: '92 cm',
          Shoes: '43 EU',
          Eyes: 'Hazel',
          Hair: 'Black',
          Availability: 'In Town'
        },
        hair: 'Black',
        eyes: 'Hazel',
        availability: 'In Town',
        primaryImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=80',
        bio: 'Sculptural presence and editorial versatility across luxury fragrances, leather goods, and Paris menswear runways.',
        credits: ['Paris Menswear Show', 'Noir Fragrance Global', 'GQ Editorial'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85', caption: 'Close-Up — Paris' },
            { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85', caption: 'Studio Daylight — London' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85', caption: 'Polaroid — Front' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85', caption: 'Fragrance Print Campaign' }
          ],
          videos: []
        }
      },
      {
        slug: 'mateo-s',
        name: 'Mateo S.',
        division: 'men',
        boardLabel: 'MEN / MAIN BOARD',
        heightCm: 186,
        specs: {
          Height: '186 cm / 6\'1"',
          Chest: '95 cm',
          Waist: '75 cm',
          Hips: '93 cm',
          Shoes: '43 EU',
          Eyes: 'Brown',
          Hair: 'Brown',
          Availability: 'Available'
        },
        hair: 'Brown',
        eyes: 'Brown',
        availability: 'Available',
        primaryImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80',
        bio: 'Clean-cut architectural lines and athletic tailoring fit, frequently booked for Milan and New York lookbooks.',
        credits: ['Milan Lookbook AW26', 'New York Menswear', 'Luxury Eyewear Print'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85', caption: 'Portrait — Milan' },
            { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85', caption: 'Studio — New York' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digital — Profile' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85', caption: 'Capsule Tailoring' }
          ],
          videos: []
        }
      },
      {
        slug: 'kofi-a',
        name: 'Kofi A.',
        division: 'men',
        boardLabel: 'MEN / MAIN BOARD',
        heightCm: 190,
        specs: {
          Height: '190 cm / 6\'3"',
          Chest: '98 cm',
          Waist: '77 cm',
          Hips: '95 cm',
          Shoes: '45 EU',
          Eyes: 'Dark Brown',
          Hair: 'Black',
          Availability: 'On Request'
        },
        hair: 'Black',
        eyes: 'Brown',
        availability: 'On Request',
        primaryImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80',
        bio: 'Commanding stature and calm intensity. Kofi has walked international menswear shows in London, Paris, and Milan.',
        credits: ['London Fashion Week Closer', 'Paris Luxury Outerwear', 'Editorial Cover Story'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85', caption: 'Tailoring Study — London' },
            { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85', caption: 'Portrait — Paris' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digital — Studio' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85', caption: 'Global Menswear AW26' }
          ],
          videos: []
        }
      },
      {
        slug: 'zara-m',
        name: 'Zara M.',
        division: 'development',
        boardLabel: 'DEVELOPMENT / NEW FACES',
        heightCm: 178,
        specs: {
          Height: '178 cm / 5\'10"',
          Bust: '80 cm',
          Waist: '59 cm',
          Hips: '88 cm',
          Shoes: '39 EU',
          Eyes: 'Brown',
          Hair: 'Black',
          Availability: 'Available'
        },
        hair: 'Black',
        eyes: 'Brown',
        availability: 'Available',
        primaryImg: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
        bio: 'Discovered through THE BOARD international scouting desk. Currently in editorial development for upcoming Paris and London show seasons.',
        credits: ['THE BOARD New Faces Test', 'London Emerging Talent Spotlight'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=85', caption: 'Development Test — London' },
            { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85', caption: 'Monochrome Close-Up' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=85', caption: 'Initial Polaroid — Daylight' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85', caption: 'New Faces Capsule' }
          ],
          videos: [
            { src: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-a-dark-studio-39878-large.mp4', poster: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80', caption: 'New Faces Walk & Slate' }
          ]
        }
      },
      {
        slug: 'noah-c',
        name: 'Noah C.',
        division: 'development',
        boardLabel: 'DEVELOPMENT / NEW FACES',
        heightCm: 188,
        specs: {
          Height: '188 cm / 6\'2"',
          Chest: '93 cm',
          Waist: '73 cm',
          Hips: '91 cm',
          Shoes: '44 EU',
          Eyes: 'Blue',
          Hair: 'Blonde',
          Availability: 'In Town'
        },
        hair: 'Blonde',
        eyes: 'Blue',
        availability: 'In Town',
        primaryImg: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=80',
        bio: 'Fresh face on THE BOARD Development roster, building his international book ahead of Milan Menswear castings.',
        credits: ['Studio Development Series', 'New Faces Presentation'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=85', caption: 'Studio Test — London' },
            { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85', caption: 'Daylight Portrait' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digital — Front' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85', caption: 'Emerging Menswear Editorial' }
          ],
          videos: []
        }
      },
      {
        slug: 'ines-p',
        name: 'Ines P.',
        division: 'development',
        boardLabel: 'DEVELOPMENT / NEW FACES',
        heightCm: 176,
        specs: {
          Height: '176 cm / 5\'9"',
          Bust: '81 cm',
          Waist: '60 cm',
          Hips: '88 cm',
          Shoes: '38 EU',
          Eyes: 'Green',
          Hair: 'Brown',
          Availability: 'Available'
        },
        hair: 'Brown',
        eyes: 'Green',
        availability: 'Available',
        primaryImg: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
        bio: 'Expressive editorial face with natural camera intuition, currently shooting monochrome test series in Paris.',
        credits: ['Paris Development Series', 'Independent Lookbook'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85', caption: 'Portrait — Paris' },
            { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85', caption: 'Editorial Frame' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digital — Headshot' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85', caption: 'Lookbook Preview' }
          ],
          videos: []
        }
      },
      // GAMBIA DIVISION
      {
        slug: 'aminata-j',
        name: 'Aminata J.',
        division: 'gambia',
        boardLabel: 'GAMBIA / BANJUL BOARD',
        heightCm: 180,
        specs: {
          Height: '180 cm / 5\'11"',
          Bust: '81 cm',
          Waist: '59 cm',
          Hips: '89 cm',
          Shoes: '40 EU',
          Eyes: 'Dark Brown',
          Hair: 'Black',
          Availability: 'Available'
        },
        hair: 'Black',
        eyes: 'Brown',
        availability: 'Available',
        primaryImg: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80',
        bio: 'Scouted in Banjul and developed under Adama Jobe\'s direct mentorship for international runway, beauty, and editorial placement.',
        credits: ['Banjul Editorial Series', 'London Showcase Preview', 'West Africa Fashion Spotlight'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1200&q=85', caption: 'Banjul Studio — Natural Light' },
            { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85', caption: 'Editorial Portrait — Monochrome' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digital — Banjul' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85', caption: 'Heritage Monochrome Capsule' }
          ],
          videos: [
            { src: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-a-dark-studio-39878-large.mp4', poster: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=80', caption: 'Banjul Studio Walk & Introduction' }
          ]
        }
      },
      {
        slug: 'lamin-s',
        name: 'Lamin S.',
        division: 'gambia',
        boardLabel: 'GAMBIA / BANJUL BOARD',
        heightCm: 189,
        specs: {
          Height: '189 cm / 6\'2.5"',
          Chest: '96 cm',
          Waist: '75 cm',
          Hips: '93 cm',
          Shoes: '44 EU',
          Eyes: 'Dark Brown',
          Hair: 'Black',
          Availability: 'In Town'
        },
        hair: 'Black',
        eyes: 'Brown',
        availability: 'In Town',
        primaryImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80',
        bio: 'Representing THE BOARD Gambia division with commanding runway proportions and tailored editorial poise.',
        credits: ['Banjul Menswear Editorial', 'Dakar & London Showcase'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85', caption: 'Tailoring Study — Banjul' },
            { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85', caption: 'Monochrome Portrait' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=85', caption: 'Natural Digital — Headshot' }
          ],
          campaigns: [
            { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85', caption: 'Menswear Lookbook' }
          ],
          videos: []
        }
      },
      {
        slug: 'fatou-b',
        name: 'Fatou B.',
        division: 'gambia',
        boardLabel: 'GAMBIA / BANJUL BOARD',
        heightCm: 178,
        specs: {
          Height: '178 cm / 5\'10"',
          Bust: '80 cm',
          Waist: '58 cm',
          Hips: '88 cm',
          Shoes: '39 EU',
          Eyes: 'Dark Brown',
          Hair: 'Black',
          Availability: 'Available'
        },
        hair: 'Black',
        eyes: 'Brown',
        availability: 'Available',
        primaryImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
        secondaryImg: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80',
        bio: 'Distinctive West African editorial talent preparing for international show seasons across Europe.',
        credits: ['THE BOARD Gambia Scouting Selection', 'Studio Portrait Series'],
        gallery: {
          portfolio: [
            { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85', caption: 'Editorial Frame — Banjul' }
          ],
          digitals: [
            { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=85', caption: 'Polaroid — Daylight' }
          ],
          campaigns: [],
          videos: []
        }
      }
    ],

    journalArticles: [
      {
        slug: 'milan-aw26',
        category: 'Runway',
        date: 'NOVEMBER 2026',
        readTime: '4 MIN READ',
        title: 'Milan Fashion Week AW26: Monochrome Dominance',
        excerpt: 'Across six days of architectural tailoring and stark studio lighting, THE BOARD talent opened and closed major international collections.',
        heroImg: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1400&q=80',
        pullQuote: 'True presence on the runway does not rely on excess; it lives in stillness, proportion, and unshakeable poise.',
        body: [
          'As Milan closed its Autumn/Winter 2026 calendar, one aesthetic thread united the season\'s most talked-about collections: a disciplined return to monochrome rigor. Designers stripped away decorative noise in favor of sculpted wool, razor-sharp lapels, and shadow-drenched lighting.',
          'Talent from THE BOARD MODEL MANAGEMENT anchored key shows from opening walk to finale. Elena V. and Marcus K. led a roster of 14 agency faces booked across Milan\'s premier ateliers, demonstrating the agency\'s commitment to long-term editorial positioning over fleeting trends.',
          'Backstage, the mood was focused and unhurried. Working closely with casting directors across Milan, Paris, and London, our booking desk ensured each model stepped onto the runway prepared for both international press and global campaign follow-ons.'
        ]
      },
      {
        slug: 'development-winter-intake',
        category: 'Agency News',
        date: 'OCTOBER 2026',
        readTime: '3 MIN READ',
        title: 'Development Board Winter Scouting & Global Placement Intake',
        excerpt: 'Direct placement pathways for emerging editorial talent across London, Milan, and Paris show seasons.',
        heroImg: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
        pullQuote: 'Every global career begins with honest digitals, disciplined mentorship, and the right first room.',
        body: [
          'THE BOARD\'s Development Division exists to bridge raw potential and international longevity. Rather than signing faces in bulk, our scouting directors work one-on-one with emerging talent to refine walk, camera presence, and portfolio architecture.',
          'For the upcoming Winter Scouting Intake, our team is reviewing natural, unretouched digitals from applicants worldwide. Selected faces enter a tailored development track with studio tests in London and Paris before direct placement with partner boards.',
          'In keeping with our strict Scouting & Safety Policy, THE BOARD never charges upfront fees to apply or be represented, and all minor applicants are supported with mandatory parent or guardian involvement.'
        ]
      },
      {
        slug: 'adama-jobe-vision',
        category: 'Spotlight',
        date: 'SEPTEMBER 2026',
        readTime: '5 MIN READ',
        title: 'Architecture of Presence: Inside THE BOARD With Adama Jobe',
        excerpt: 'Founder Adama Jobe on building an international agency rooted in talent, integrity, and global opportunity.',
        heroImg: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1400&q=80',
        pullQuote: 'We don\'t just discover faces. We build careers.',
        body: [
          'Founded by Adama Jobe, an international model with over 14 years of industry experience, THE BOARD MODEL MANAGEMENT was born from a longstanding ambition to contribute to the industry from a different perspective.',
          'Having spent more than a decade working within fashion, Adama brings first-hand industry knowledge, experience and an understanding of what it takes to build and sustain a modelling career.',
          'With an international outlook and a commitment to individuality, professionalism and purposeful representation, THE BOARD aims to build meaningful careers and lasting industry relationships across London, Paris, Milan, New York, and The Gambia.'
        ]
      },
      {
        slug: 'paris-couture-backstage',
        category: 'Editorial',
        date: 'AUGUST 2026',
        readTime: '4 MIN READ',
        title: 'Paris Haute Couture: Unfiltered Backstage Polaroids',
        excerpt: 'An intimate monochrome look behind the curtain as THE BOARD models prepare for Haute Couture presentations.',
        heroImg: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80',
        pullQuote: 'Between final fittings and the first step onto the runway, silence becomes its own kind of electricity.',
        body: [
          'Shot exclusively in natural window light between fittings in the 1st arrondissement, this series captures the quiet intensity of Haute Couture week.',
          'Without retouching or artificial staging, the portraits highlight the individuality that defines THE BOARD\'s main board—where posture, gaze, and garment become a single sculptural line.'
        ]
      }
    ]
  };

  let hydrated = DEFAULT_DATA;
  try {
    const raw = localStorage.getItem('theboard_cms_override');
    if (raw) {
      const parsed = JSON.parse(raw);
      hydrated = {
        heroConfig: parsed.heroConfig ? Object.assign({}, DEFAULT_DATA.heroConfig, parsed.heroConfig) : DEFAULT_DATA.heroConfig,
        models: Array.isArray(parsed.models) && parsed.models.length ? parsed.models : DEFAULT_DATA.models,
        journalArticles: Array.isArray(parsed.journalArticles) && parsed.journalArticles.length ? parsed.journalArticles : DEFAULT_DATA.journalArticles
      };
    }
  } catch (err) {
    hydrated = DEFAULT_DATA;
  }

  window.THE_BOARD_DEFAULT_DATA = DEFAULT_DATA;
  window.THE_BOARD_DATA = hydrated;
})();
