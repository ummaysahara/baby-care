import React from 'react';
import { Link } from 'react-router-dom';
import invisible from '../components/images/invisible.png'
import PoppySeed from '../components/images/poppySeeds.png'
import OrangeSeed from '../components/images/OrangeSeed.png'
import SweetPea from '../components/images/SweetPea.png'
import PuffedRice from '../components/images/PuffedRice.png'
import PumpkinSeeds from '../components/images/PumpkinSeeds.png'
import grapes from '../components/images/grapes.png'
import strawberry from '../components/images/strawberry.png'
import Jujube from '../components/images/Jujube.png'
import lemon from '../components/images/lemon.png'
import HogPlum from '../components/images/HogPlum.png'
import Apple from '../components/images/Apple.png'
import Pomegranate from '../components/images/Pomegranate.png'
import StarFruit from '../components/images/StarFruit.png'
import AppleBanana from '../components/images/AppleBanana.png'
import LadysFinger from '../components/images/LadysFinger.png'
import carrot from '../components/images/carrot.png'
import Cucumber from '../components/images/Cucumber.png'
import CavendishBanana from '../components/images/CavendishBanana.png'
import SweetPotato from '../components/images/SweetPotato.png'
import Papaya from '../components/images/Papaya.png'
import GreenCoconut from '../components/images/GreenCoconut.png'
import Pineapple from '../components/images/Pineapple.png'
import RidgeGourd from '../components/images/RidgeGourd.png'
import SpongeGourd from '../components/images/SpongeGourd.png'
import SnakeGourd from '../components/images/SnakeGourd.png'
import AppleBananas from '../components/images/AppleBananas.png'
import LadysFingers from '../components/images/LadysFingers.png'
import Muskmelon from '../components/images/Muskmelon.png'
import carrots from '../components/images/carrots.png'
import FazliMango from '../components/images/FazliMango.png'
import Pomelo from '../components/images/Pomelo.png'
import papayas from '../components/images/papayas.png'
import watermelon from '../components/images/watermelon.png'
import greencocnuts from '../components/images/greencocnuts.png'
import BottleGourd from '../components/images/BottleGourd.png'
import pineapples from '../components/images/pineapples.png'
import jackfruit from '../components/images/jackfruit.png'

const PregnancyGuide = () => {
    // ১-৪০ সপ্তাহের পূর্ণাঙ্গ লিস্ট
    const allWeeks = [
        { week: 1, title: "Week 1-3: Conception", size: "Invisible", detail: "Your body prepares for pregnancy. Fertilization occurs at the end of week 2 or start of week 3.", image: invisible },

        { week: 4, title: "Week 4: Implantation", size: "Poppy Seed", detail: "The embryo implants into the uterus. Early pregnancy tests may now show positive.", image: PoppySeed },

        { week: 5, title: "Week 5: Heart Starts Beating", size: "Orange Seed", detail: "The circulatory system and the tiny heart begin to form and pulse.", image: OrangeSeed },

        { week: 6, title: "Week 6: Facial Features", size: "Sweet Pea", detail: "Eyes, nose, and ears start to take shape. Tiny buds for arms and legs appear.", image: SweetPea },

        { week: 7, title: "Week 7: Brain Development", size: "Puffed Rice", detail: "The baby's brain is developing rapidly, generating 100 new cells every minute!", image: PuffedRice },

        { week: 8, title: "Week 8: Baby is Moving", size: "Pumpkin Seeds", detail: "Webbed fingers and toes are forming. The baby starts making small, jerky movements.", image: PumpkinSeeds },

        { week: 9, title: "Week 9: Essential Organs", size: "grapes", detail: "The tail at the bottom of the spinal cord disappears. Organs like the liver and spleen develop.", image: grapes },

        { week: 10, title: "Week 10: Vital Organs Functioning", size: "strawberry", detail: "The baby is now officially a 'fetus'. Kidneys are starting to produce urine.", image: strawberry },

        { week: 11, title: "Week 11: Active Baby", size: "Jujube", detail: "The baby is stretching and somersaulting, though you can't feel it yet.", image: Jujube },

        { week: 12, title: "Week 12: Reflexes Appear", size: "Lime", detail: "The baby can now open and close its fingers and curl its toes.", image: lemon },

        { week: 13, title: "Week 13: Fingerprints", size: "HogPlum", detail: "The baby's unique fingerprints have formed. Vocal cords are also developing.", image: HogPlum },

        { week: 14, title: "Week 14: Facial Expressions", size: "Apple", detail: "The baby can squint, frown, and grimace as facial muscles are tested.", image: Apple },

        { week: 15, title: "Week 15: Sensing Light", size: "Pomegranate", detail: "The baby's eyes are still fused shut, but they can sense light from outside the womb.", image: Pomegranate },

        { week: 16, title: "Week 16: Holding Steady", size: "Star Fruit", detail: "The baby can hold its head up. The nervous system is making connections to all muscles.", image: StarFruit },

        { week: 17, title: "Week 17: Stronger Skeleton", size: "Apple Banana", detail: "Rubber-like cartilage is turning into hard bone. The umbilical cord is growing thicker.", image: AppleBanana },

        { week: 18, title: "Week 18: Baby Can Hear", size: "Lady's Finger", detail: "The baby may be able to hear your heartbeat and your voice now.", image: LadysFinger },

        { week: 19, title: "Week 19: Vernix Coating", size: "carrot", detail: "A greasy white coating (vernix) protects the baby's skin from the amniotic fluid.", image: carrot },

        { week: 20, title: "Week 20: Halfway Mark", size: "Cucumber", detail: "You're at the midpoint! You might start feeling 'quickening' or tiny kicks.", image: Cucumber },

        { week: 21, title: "Week 21: Tasting Food", size: "Cavendish Banana", detail: "The baby is swallowing amniotic fluid and can taste what you eat.", image: CavendishBanana },

        { week: 22, title: "Week 22: Developing Senses", size: "Sweet Potato", detail: "The baby's sense of touch is developing. They can now feel their own face.", image: SweetPotato },

        { week: 23, title: "Week 23: Rapid Eye Movement", size: "Papaya", detail: "The baby's inner ear is fully developed, helping them understand balance.", image: Papaya },
        { week: 24, title: "Week 24: Real Hair", size: "Green Coconut", detail: "The baby's hair is growing, though it has no pigment yet and looks white.", image: GreenCoconut },

        { week: 25, title: "Week 25: Grasping", size: "Pineapple", detail: "The baby can now reach out and grab the umbilical cord with their hands.", image: Pineapple },

        { week: 26, title: "Week 26: Eyes Open", size: "Ridge Gourd", detail: "The baby starts to inhale and exhale small amounts of amniotic fluid for lung practice.", image: RidgeGourd },

        { week: 27, title: "Week 27: Hiccups", size: "Sponge Gourd", detail: "You might feel rhythmic tapping movements—your baby has hiccups!", image: SpongeGourd },
        { week: 28, title: "Week 28: Dreaming", size: "Snake Gourd", detail: "The baby has REM (Rapid Eye Movement) sleep, meaning they may be dreaming.", image: SnakeGourd },

        { week: 29, title: "Week 29: Regulating Temp", size: "Apple Bananas", detail: "The brain is now developed enough to help regulate the baby's body temperature.", image: AppleBananas },

        { week: 30, title: "Week 30: Shedding Lanugo", size: "Lady's Fingers", detail: "The fine hair covering the baby's body (lanugo) starts to disappear.", image: LadysFingers },

        { week: 31, title: "Week 31: Turning Head", size: "Muskmelon", detail: "The baby can turn its head from side to side. Fat is accumulating under the skin.", image: Muskmelon },

        { week: 32, title: "Week 32: Practice Breathing", size: "carrots", detail: "The baby is practicing breathing and getting ready for the outside world.", image: carrots },

        { week: 33, title: "Week 33: Immune System", size: "Fazli Mango", detail: "Antibodies are being passed from mom to baby to build their immune system.", image: FazliMango },
        { week: 34, title: "Week 34: Sleeping Soundly", size: "Pomelo", detail: "The baby's eyes close when sleeping and open when awake.", image: Pomelo },

        { week: 35, title: "Week 35: Brain Growth", size: "papayas", detail: "The brain continues to grow rapidly. The baby is mostly filling up the uterus now.", image: papayas },

        { week: 36, title: "Week 36: Gaining Weight", size: "watermelon", detail: "The baby is gaining about an ounce a day. Most babies head down by now.", image: watermelon },

        { week: 37, title: "Week 37: Early Term", size: "green Cocnuts", detail: "The baby is now considered early term. Their coordination is improving.", image: greencocnuts },

        { week: 38, title: "Week 38: Lung Development", size: "BottleGourd", detail: "Lungs are maturing and the baby's grasp is becoming very firm.", image: BottleGourd },

        { week: 39, title: "Week 39: Full Term", size: "Pineapples", detail: "The baby is now full term. Physical development is complete.", image: pineapples },

        { week: 40, title: "Week 40: Birth Day!", size: "Jackfruit", detail: "Your baby is ready! Don't worry if they are a few days late.", image: jackfruit }
    ];

    return (
        <div style={{ padding: "40px 20px", maxWidth: "900px", margin: "0 auto" }}>
            <Link to="/" style={{ color: "#FF69B4", textDecoration: "none" }}>← Back to Home</Link>

            <header style={{ textAlign: 'center', margin: '30px 0' }}>
                <h1 style={{ color: "#333" }}>Pregnancy Week-by-Week Guide</h1>
            </header>
            <p style={{ textAlign: 'center', margin: '30px 0' }}>Pregnancy is an adventure! Let us help you—find pregnancy week-by-week info on baby's development, pregnancy symptoms week-by-week, and weekly tasks.</p>
            <div style={{ position: "relative" }}>
                {allWeeks.map((item) => (
                    <div key={item.week} style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "30px",
                        padding: "20px",
                        backgroundColor: "#fdf8ff",
                        borderRadius: "15px",

                        boxShadow: "0 3px 9px rgba(0,0,0,0.05)"
                    }}>
                        {/* ছোট গোল ইমেজ */}
                        <img
                            src={item.image}
                            alt={item.size}
                            style={{
                                width: "150px",       // এখানে ১০০ বা ৮০ পিক্সেল করে দিলে ছবিগুলো ছোট দেখাবে
                                height: "150px",
                                objectFit: "contain",
                                marginRight: "20px",
                                borderRadius: "10px", // ছবিগুলোকে কিছুটা গোল করার জন্য
                                border: "1px solid #eee"
                            }}
                        />
                        <div>
                            <h3 style={{ margin: "0", color: "#333" }}>{item.title}</h3>
                            <p style={{ margin: "5px 0", fontSize: "12px", color: "#FF69B4", fontWeight: "bold" }}>Size: {item.size}</p>
                            <p style={{ margin: "0", fontSize: "14px", color: "#666" }}>{item.detail}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PregnancyGuide;