import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import styles from "./sidebar.module.css";
import image from "../../../assets/duck.png";
import sonde from '../../../assets/ducksond.mp3';
import useSound from 'use-sound';

function Sidebar({ activeTypingPage }) {
    const links = [
        { icon: "fa-chart-line", title: "status", path: "/" },
        { icon: "fa-users-line", title: "user mangment", path: "/user", name: "user" },
        { icon: "fa-building", title: "projects mangment", path: "/projects", name: "project" },
        { icon: "fa-building", title: "developers mangement", path: "/developers", name: "developer" },
        { icon: "fa-globe", title: "smc" },
        { icon: "fa-message", title: "live chat" },
    ];

    // 1. بنعرف صوت البطة هنا باستخدام الـ hook
    const [playDuckSound] = useSound(sonde);

    // 2. الـ useEffect ده هيراقب الـ activeTypingPage
    // أول ما تتغير وقيمتها تساوي صفحة من اللي فيهم بطة، الصوت هيشتغل فوراً
    useEffect(() => {
        if (activeTypingPage === "user" || activeTypingPage === "project" || activeTypingPage === "developer") {
            playDuckSound();
        }
    }, [activeTypingPage, playDuckSound]);

    return (
        <aside className={`min-vh-100 py-4 ${styles.sidebar}`}>
            <div className="px-4 fw-semibold fs-4 mb-3">Dashboard</div>
            <nav>
                {links.map((item, index) => (
                    <NavLink
                        to={item.path} 
                        key={index} 
                        className={`${styles.navItem} py-4 px-3 d-flex align-items-center gap-3`}
                    >
                        <div>
                            <i className={`fa-solid ${item.icon} ${styles.icon}`}></i>
                            <span className={styles.linkTitle}>{item.title}</span>
                        </div>
                        
                        {/* ظهور صورة البطة */}
                        {activeTypingPage === item.name && (
                            <div className={styles.image}>
                                <img src={image} alt="duck" className="w-100" />
                            </div>
                        )}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;