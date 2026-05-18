// আপনার পাথ অনুযায়ী ইমপোর্ট করুন
import feverImg from '../components/images/fever.jpg';;
import foodImg from '../components/images/food.jpg';
import sleepImg from '../components/images/sleep.jpg';

export const blogPosts = [
    {
        id: 1,
        title: "Managing Baby Fever",
        category: "Health",
        date: "2026-02-15",
        image: feverImg, // এখানে ভ্যারিয়েবলটি ব্যবহার করুন
        description: "Tips to handle mild fever in babies safely.",
        content: "Fever is often the body's way of fighting infection. For neonates (0-28 days), a temperature of 100.4°F requires immediate care."
    },
    {
        id: 2,
        title: "6 month+ Baby Food Chart",
        category: "Nutrition",
        date: "2026-02-12",
        image: foodImg,
        description: "Healthy meal ideas for 1-year-old babies.",
        content: "At 12 months, your baby can eat most of the foods the rest of the family eats. Focus on iron-rich foods."
    },
    {
        id: 3,
        title: "Sleep Routine Tips",
        category: "Sleep",
        date: "2026-02-10",
        image: sleepImg,
        description: "How to maintain proper sleep schedule for babies.",
        content: "A consistent bedtime routine helps babies signal that it's time to sleep."
    }
];