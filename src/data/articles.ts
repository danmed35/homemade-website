import related1 from '../assets/related-1.jpg';
import related2 from '../assets/related-2.jpg';
import related3 from '../assets/related-3.jpg';
import related4 from '../assets/related-4.jpg';
import blogMainImg from '../assets/blog-article-main.jpg';

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  quote?: string;
  author: string;
  date: string;
  image: string;
  readTime: string;
}

export const articles: Article[] = [
  {
    slug: 'ultimate-guide-full-body-workouts',
    title: 'The Ultimate Guide to Full-Body Workouts',
    excerpt: 'Discover exercises that target every muscle group, helping you build strength and endurance. Perfect for beginners and seasoned gym-goers alike.',
    content: [
      'Full-body workouts are one of the most efficient ways to build strength, burn calories, and improve overall fitness. Whether you\'re a beginner just starting your fitness journey or a seasoned athlete looking to optimize your training, understanding how to structure and execute full-body workouts can transform your results.',
      'The beauty of full-body training lies in its efficiency. Instead of splitting your workouts into separate muscle groups across multiple days, you train your entire body in each session. This approach not only saves time but also increases the frequency at which each muscle group is trained, leading to better muscle protein synthesis and faster gains.',
      'When designing a full-body workout, it\'s essential to include movements that target all major muscle groups: chest, back, shoulders, arms, core, and legs. Compound exercises like squats, deadlifts, bench presses, and rows should form the foundation of your routine, as they work multiple muscles simultaneously and provide the most bang for your buck.',
      'A well-structured full-body workout might include: barbell squats for legs and core, bench press for chest and triceps, bent-over rows for back and biceps, overhead press for shoulders, and planks for core stability. Aim for 3-4 sets of 8-12 reps for each exercise, with 60-90 seconds of rest between sets.',
      'Recovery is just as important as the workout itself. Since full-body training recruits multiple muscle groups, your body needs adequate time to repair and grow. Most people benefit from training 3-4 times per week with at least one rest day between sessions. During rest days, focus on light activity, stretching, and proper nutrition.',
      'Nutrition plays a crucial role in maximizing your full-body workout results. Ensure you\'re consuming adequate protein (aim for 1.6-2.2 grams per kilogram of body weight), complex carbohydrates for energy, and healthy fats for hormone production. Staying hydrated and getting 7-9 hours of sleep will further support your recovery and performance.',
    ],
    quote: 'With over a decade of experience in the fitness industry, Alex specializes in strength training and functional fitness. Certified by NASM and known for his motivational style, Alex designs workout programs that are both challenging and achievable. His passion lies in helping clients build strength and confidence through personalized training routines.',
    author: 'Alex Carter',
    date: 'January 23, 2025',
    image: blogMainImg,
    readTime: '8 min read',
  },
  {
    slug: '5-tips-better-cardio-sessions',
    title: '5 Tips for Better Cardio Sessions',
    excerpt: 'Improve your cardio performance with these simple yet effective techniques to maximize your workouts.',
    content: [
      'Cardiovascular exercise is a cornerstone of any fitness routine, but many people find themselves stuck in a plateau or struggling to make progress. The good news is that with a few strategic adjustments, you can dramatically improve your cardio sessions and see better results in less time.',
      'Tip 1: Incorporate Interval Training. Instead of maintaining a steady pace throughout your workout, alternate between periods of high intensity and recovery. High-Intensity Interval Training (HIIT) has been shown to burn more calories, improve cardiovascular health, and boost metabolism more effectively than steady-state cardio.',
      'Tip 2: Monitor Your Heart Rate. Training in the right heart rate zone is crucial for achieving your specific goals. For fat burning, aim for 60-70% of your maximum heart rate. For improving cardiovascular endurance, target 70-85%. Use a heart rate monitor or fitness tracker to stay in your optimal zone.',
      'Tip 3: Mix Up Your Modalities. Your body adapts quickly to repetitive movements, leading to diminished returns. Rotate between different cardio activities like running, cycling, swimming, rowing, and jump rope. This cross-training approach prevents boredom, reduces overuse injuries, and challenges your body in new ways.',
      'Tip 4: Prioritize Proper Warm-Up and Cool-Down. Spending 5-10 minutes warming up prepares your cardiovascular system for intense activity and reduces injury risk. Similarly, a proper cool-down helps your heart rate return to normal gradually and aids in recovery. Never skip these crucial components.',
      'Tip 5: Stay Consistent and Progressive. The key to cardio improvement is consistency. Aim for at least 150 minutes of moderate-intensity or 75 minutes of vigorous-intensity cardio per week. Gradually increase duration, intensity, or frequency every 2-3 weeks to continue challenging your body and avoid plateaus.',
    ],
    quote: 'Maya believes that cardio doesn\'t have to be boring. With creative programming and the right mindset, anyone can fall in love with cardiovascular training and reap its countless benefits for heart health and overall well-being.',
    author: 'Maya Lee',
    date: 'January 20, 2025',
    image: related2,
    readTime: '6 min read',
  },
  {
    slug: 'meal-prep-basics-gym-enthusiasts',
    title: 'Meal Prep Basics for Gym Enthusiasts',
    excerpt: 'Fuel your workouts with balanced, easy-to-prepare meals. A guide for planning, prepping, and staying on track.',
    content: [
      'Nutrition is the foundation of any successful fitness program. You can train as hard as you want, but without proper fuel, your body won\'t have the resources it needs to build muscle, recover from workouts, and perform at its best. Meal prepping is the secret weapon of athletes and fitness enthusiasts who consistently achieve their goals.',
      'The first step in successful meal prep is planning. Take time each week to outline your meals and snacks. Consider your training schedule, caloric needs, and macronutrient goals. A balanced meal for gym enthusiasts typically includes a lean protein source, complex carbohydrates, vegetables, and healthy fats.',
      'Batch cooking is the cornerstone of efficient meal prep. Choose one or two days per week to prepare large quantities of staple foods. Cook several pounds of chicken breast, prepare a big pot of rice or quinoa, roast a variety of vegetables, and hard-boil a dozen eggs. These basics can be mixed and matched throughout the week.',
      'Invest in quality food storage containers. Glass containers are durable, microwave-safe, and won\'t absorb odors. Having the right containers makes it easy to portion out meals and grab them on the go. Label containers with the date prepared to ensure freshness.',
      'Pre-workout meals should be consumed 2-3 hours before training and focus on carbohydrates for energy with moderate protein. Post-workout nutrition is crucial for recovery—aim to consume protein and carbohydrates within 30-60 minutes after training to maximize muscle protein synthesis and glycogen replenishment.',
      'Don\'t forget about snacks. Prepare healthy options like Greek yogurt with berries, protein balls, cut vegetables with hummus, or trail mix. Having these ready prevents you from reaching for unhealthy convenience foods when hunger strikes between meals.',
    ],
    quote: 'Jordan emphasizes that meal prep isn\'t about perfection—it\'s about progress. Starting with just a few prepped meals per week can make a significant difference in your nutrition and fitness journey.',
    author: 'Jordan Reyes',
    date: 'January 18, 2025',
    image: related3,
    readTime: '7 min read',
  },
  {
    slug: 'building-core-strength-essential-exercises',
    title: 'Building Core Strength: Essential Exercises',
    excerpt: 'A strong core is essential for stability and injury prevention. Learn the best exercises to enhance your midsection.',
    content: [
      'Your core is much more than just your abdominal muscles—it\'s a complex network of muscles that stabilizes your spine, pelvis, and shoulders. A strong core is the foundation for virtually every movement you make, from lifting weights to simply walking. It protects your lower back, improves posture, and enhances athletic performance.',
      'The core includes the rectus abdominis (the "six-pack" muscles), obliques (side muscles), transverse abdominis (deep stabilizing muscle), erector spinae (lower back), and the muscles of the pelvic floor. Effective core training addresses all of these muscle groups, not just the visible abs.',
      'Planks are one of the most effective core exercises because they engage multiple muscle groups simultaneously. Start with the basic forearm plank, ensuring your body forms a straight line from head to heels. Progress to variations like side planks, plank jacks, and plank-to-pushup transitions as you build strength.',
      'Dead bugs are excellent for developing coordination and anti-rotation strength. Lie on your back with arms extended toward the ceiling and knees bent at 90 degrees. Slowly extend opposite arm and leg while keeping your lower back pressed into the floor. This exercise teaches your core to stabilize while your limbs move independently.',
      'Bird dogs work the posterior chain of your core, particularly the erector spinae and glutes. From a hands-and-knees position, extend your right arm and left leg simultaneously, then return and switch sides. Focus on maintaining a neutral spine throughout the movement.',
      'Don\'t neglect rotational exercises like Russian twists, cable woodchops, and medicine ball throws. These movements train your obliques and prepare your core for real-world activities that involve twisting and turning. Always engage your core before initiating any rotational movement to protect your spine.',
    ],
    quote: 'Elena advocates for quality over quantity in core training. Ten perfectly executed reps with full engagement will yield better results than fifty rushed repetitions with poor form.',
    author: 'Elena Rodriguez',
    date: 'January 15, 2025',
    image: related4,
    readTime: '6 min read',
  },
  {
    slug: 'recovery-techniques-every-athlete-should-know',
    title: 'Recovery Techniques Every Athlete Should Know',
    excerpt: 'Learn the best methods to recover faster and train harder.',
    content: [
      'Recovery is where the magic happens. While training provides the stimulus for improvement, it\'s during rest and recovery that your body actually adapts, repairs muscle tissue, and grows stronger. Athletes who prioritize recovery often outperform those who focus solely on training intensity.',
      'Sleep is the most powerful recovery tool at your disposal. During deep sleep, your body releases growth hormone, repairs damaged tissues, and consolidates motor learning. Aim for 7-9 hours of quality sleep per night, and consider adjusting your schedule to wake up naturally rather than to an alarm.',
      'Active recovery involves low-intensity movement that promotes blood flow and helps clear metabolic waste from your muscles. Light walking, cycling, swimming, or yoga on rest days can speed recovery without adding stress to your system. The key is keeping the intensity low—you should be able to hold a conversation easily.',
      'Foam rolling and self-myofascial release can reduce muscle soreness and improve range of motion. Spend 10-15 minutes rolling major muscle groups, focusing extra attention on tight or tender areas. Combine foam rolling with static stretching for maximum benefit.',
      'Proper nutrition and hydration are critical for recovery. Consume adequate protein to support muscle repair, carbohydrates to replenish glycogen stores, and anti-inflammatory foods like fatty fish, berries, and leafy greens. Stay hydrated throughout the day—even mild dehydration can impair recovery and performance.',
      'Consider incorporating contrast therapy (alternating hot and cold exposure), massage, compression garments, and mindfulness practices into your recovery routine. While no single technique is a magic bullet, combining multiple recovery strategies can significantly enhance your body\'s ability to bounce back from training.',
    ],
    quote: 'Alex reminds us that rest is not laziness—it\'s an essential component of training. The athletes who learn to recover effectively are the ones who can train consistently for years without burnout or injury.',
    author: 'Alex Carter',
    date: 'January 12, 2025',
    image: related1,
    readTime: '7 min read',
  },
  {
    slug: 'home-workout-essentials-no-equipment',
    title: 'Home Workout Essentials: No Equipment Needed',
    excerpt: 'Stay fit from anywhere with these bodyweight exercises.',
    content: [
      'You don\'t need a gym membership or fancy equipment to build strength, improve cardiovascular fitness, and transform your body. Bodyweight exercises have been used for centuries to develop functional strength and can be just as effective as weight training when programmed correctly.',
      'Push-up variations form the foundation of upper body training at home. Master the basic push-up first, then progress to diamond push-ups (triceps focus), wide push-ups (chest focus), decline push-ups (upper chest), and eventually single-arm progressions. Each variation challenges your muscles differently.',
      'Squats and lunges are essential for building lower body strength and stability. Bodyweight squats, jump squats, pistol squat progressions, walking lunges, reverse lunges, and Bulgarian split squats provide endless variety. Focus on full range of motion and controlled movement.',
      'The pull-up is the king of bodyweight back exercises. If you don\'t have a pull-up bar, you can use a sturdy door frame, playground equipment, or tree branch. Start with Australian rows (inverted rows under a table) if you can\'t do full pull-ups yet, and work your way up.',
      'Burpees, mountain climbers, and jumping jacks provide intense cardiovascular challenge without any equipment. Create HIIT circuits by combining these exercises with strength movements for efficient total-body workouts that burn fat and build muscle simultaneously.',
      'Progression is key to continued improvement with bodyweight training. Track your reps, sets, and the variations you\'re using. When exercises become too easy, move to a harder variation rather than simply adding more reps. This progressive overload ensures your muscles continue to adapt and grow.',
    ],
    quote: 'Maya believes that fitness should be accessible to everyone, regardless of budget or circumstances. A floor, some space, and determination are all you need to transform your body.',
    author: 'Maya Lee',
    date: 'January 10, 2025',
    image: related2,
    readTime: '6 min read',
  },
  {
    slug: 'understanding-macros-beginners-guide',
    title: 'Understanding Macros: A Beginner\'s Guide',
    excerpt: 'Learn how to balance proteins, carbs, and fats for optimal results.',
    content: [
      'Macronutrients—proteins, carbohydrates, and fats—are the three main categories of nutrients that provide energy and support bodily functions. Understanding how to balance these macros is fundamental to achieving your fitness and health goals, whether you\'re trying to lose fat, build muscle, or improve athletic performance.',
      'Protein is essential for muscle repair, growth, and maintenance. It\'s made up of amino acids, the building blocks of muscle tissue. Active individuals should aim for 1.6-2.2 grams of protein per kilogram of body weight daily. Good sources include lean meats, fish, eggs, dairy, legumes, and plant-based protein powders.',
      'Carbohydrates are your body\'s primary energy source, particularly during high-intensity exercise. They\'re stored as glycogen in your muscles and liver, providing fuel for workouts. Complex carbohydrates like whole grains, fruits, vegetables, and legumes provide sustained energy, while simple carbs can be useful around workouts.',
      'Fats are crucial for hormone production, nutrient absorption, and brain function. Focus on unsaturated fats from sources like avocados, nuts, seeds, olive oil, and fatty fish. Limit saturated fats and avoid trans fats. Fat should typically comprise 20-35% of your total caloric intake.',
      'Calculating your macro needs starts with determining your total daily energy expenditure (TDEE). From there, allocate calories to each macronutrient based on your goals. A typical starting point might be 40% carbs, 30% protein, and 30% fat, adjusted based on your response and results.',
      'Tracking macros doesn\'t have to be obsessive. Apps like MyFitnessPal make it easy to log food and monitor your intake. Start by tracking for a few weeks to develop awareness of portion sizes and macro content, then transition to intuitive eating based on what you\'ve learned.',
    ],
    quote: 'Jordan emphasizes that there\'s no one-size-fits-all macro split. The best approach is one that supports your goals, fits your lifestyle, and can be maintained consistently over time.',
    author: 'Jordan Reyes',
    date: 'January 8, 2025',
    image: related3,
    readTime: '8 min read',
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(article => article.slug === slug);
}

export function getRelatedArticles(currentSlug: string, count: number = 4): Article[] {
  return articles
    .filter(article => article.slug !== currentSlug)
    .slice(0, count);
}
