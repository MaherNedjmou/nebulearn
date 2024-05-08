import Particles, { initParticlesEngine } from "@tsparticles/react";
import { useEffect, useMemo, useState } from "react";
import { loadSlim } from "@tsparticles/slim"; 
import { ManualParticle } from "@tsparticles/engine";

const ParticlesFlyingStars = (props) => {

    const [init, setInit] = useState(false);
    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const particlesLoaded = (container) => {
        console.log(container);
    };

    const options = useMemo(
        () => ({
            fpsLimit: 120,
            interactivity: {
                detectsOn: "window",
                events: {
                    onClick: {
                        enable: true,
                        mode: "repulse",
                    },
                    onHover: {
                        enable: true,
                        mode: 'attract',
                    },
                },
            },
            ManualParticles: [],
            particles: {
                bounces: {
                    horizontal: {
                        value: 1,
                    },
                    vertical: {
                        value: 1,
                    }
                },
                collisions: {
                    enable: true,
                    absorbe: {
                        speed:2,
                    }
                },
                color: {
                    value: "#FFFFFF",
                },
                move: {
                    direction: "none",
                    enable: true,
                    outModes: {
                        default: "bounce",
                    },
                    random: true,
                    speed: 1,
                    straight: false,
                },
                number: {
                    density: {
                        enable: true,
                    },
                    value: 400,
                },
                opacity: {
                    value: 1.0,
                },
                shape: {
                    type: "star",
                },
                size: {
                    value: { min: 1, max: 3 },
                },
            },  
            detectRetina: true,
        }),
        [],
    );
    
    return <Particles className="particles-bg" id={props.id} init={particlesLoaded} options={options} />
}

export default ParticlesFlyingStars