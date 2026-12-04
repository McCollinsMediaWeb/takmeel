'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import useMediaQuery from "../hooks/useMediaQuery";

import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Video from "yet-another-react-lightbox/plugins/video";
import Zoom from "yet-another-react-lightbox/plugins/zoom"; // ✅ Add zoom plugin

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import Slider from "react-slick";
import image1 from "../../public/as1.jpg"
import image2 from "../../public/as2.jpg"
import { useLocale } from 'next-intl';


export default function ProjectDetails44({ text1, text2, text3, interiorTitle1 = null, interiorTitle2 = null, GalleryImagesWithNames, GalleryImagesWithNames1 }) {
    const isDesktop = useMediaQuery("(min-width: 960px)");
    const [open, setOpen] = useState(false);
    const [open2, setOpen2] = useState(false);
    const sliderRef = useRef(null);
    const slickRef = useRef(null);
    const [inView, setInView] = useState(false);
    const locale = useLocale();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                }
            },
            { threshold: 0.5 }
        );

        const currentSlider = sliderRef.current;

        if (currentSlider) {
            observer.observe(currentSlider);
        }

        return () => {
            if (currentSlider) {
                observer.unobserve(currentSlider);
            }
        };
    }, []);


    // useEffect(() => {
    //     if (inView && slickRef.current) {
    //         slickRef.current.slickPlay();
    //     }
    // }, [inView]);

    // useEffect(() => {
    //     if (slickRef.current) {
    //         slickRef.current.slickPause();
    //     }
    // }, []);

    // useEffect(() => {
    //     let timer;
    //     if (inView && slickRef.current) {
    //         timer = setTimeout(() => {
    //             slickRef.current.slickPlay();
    //         }, 2000);
    //     } else {
    //         if (slickRef.current) slickRef.current.slickPause();
    //     }

    //     return () => clearTimeout(timer);
    // }, [inView]);

    const [speed, setSpeed] = useState(9000); // autoplay speed
    const [manualTrigger, setManualTrigger] = useState(false);
    useEffect(() => {
        const handleArrowClick = () => {
            console.log("arrow clicking");
            setManualTrigger(true);
            setSpeed(900); // faster for manual
        };

        // const container = document.querySelector(".UniqueSliderBox");
        // const next = container?.querySelector(".slick-next");
        // const prev = container?.querySelector(".slick-prev");

        // prev.style.display = "none"
        // next.style.display = "none"

        // if (next) next.addEventListener("click", handleArrowClick);
        // if (prev) prev.addEventListener("click", handleArrowClick);

        // return () => {
        //     if (next) next.removeEventListener("click", handleArrowClick);
        //     if (prev) prev.removeEventListener("click", handleArrowClick);
        // };
    }, []);
    const containerVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: 'easeOut',
                when: 'beforeChildren',
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    };

    var settings = {
        dots: true,
        // speed: speed,
        speed: 900,
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        // autoplay: true,
        // autoplaySpeed: 2000,
        // CssEase: 'linear',
        // cssEase: 'ease-in-out',
        pauseOnHover: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true,
                    centerMode: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    initialSlide: 1,
                    centerMode: true
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: true
                }
            }
        ],
        // beforeChange: () => {
        //     if (manualTrigger) {
        //         setSpeed(500); // fast manual transition
        //         setManualTrigger(false);

        //         // Restore autoplay speed shortly after
        //         setTimeout(() => setSpeed(9000), 100);
        //     }
        // },
        beforeChange: () => {
            if (manualTrigger) {
                setManualTrigger(false);
                // Revert back to slow scroll shortly after manual interaction
                setTimeout(() => setSpeed(9000), 300); // keep enough delay to complete scroll
            }
        },
    };

    // var settings = {
    //     dots: true,
    //     speed: 9000,
    //     slidesToShow: 3,
    //     slidesToScroll: 3,
    //     initialSlide: 0,
    //     infinite: true,
    //     // autoplay: true,
    //     autoplaySpeed: 0,
    //     CssEase: 'linear',         // Time between slides in milliseconds
    //     responsive: [
    //         {
    //             breakpoint: 1024,
    //             settings: {
    //                 slidesToShow: 1,
    //                 slidesToScroll: 1,
    //                 infinite: true,
    //                 dots: true,
    //                 centerMode: true
    //             }
    //         },
    //         {
    //             breakpoint: 600,
    //             settings: {
    //                 slidesToShow: 1,
    //                 slidesToScroll: 1,
    //                 initialSlide: 1,
    //                 centerMode: true
    //             }
    //         },
    //         {
    //             breakpoint: 480,
    //             settings: {
    //                 slidesToShow: 1,
    //                 slidesToScroll: 1,
    //                 centerMode: true
    //             }
    //         }
    //     ]
    // };

    return (
        <div className='position-relative pd-common bg2'>

            <div className='container'>

                <div className='row'>
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                    >

                        <motion.div className="" variants={itemVariants}>
                            <div className='col-md-12' style={{ textAlign: locale === "ar" ? "right" : undefined }}>
                                <div className="BlT1 nunito-text text-uppercase">{text1}</div>
                                <h2 className="BlT2 text-uppercase">{text2}​</h2>
                                <div className="BlT3">{text3}</div>
                            </div>
                        </motion.div>

                    </motion.div>


                    {GalleryImagesWithNames1?.length > 0 && (
                        <>

                            {interiorTitle1 && <h3 className='SbT1 col-md-12'>{interiorTitle1}</h3>}
                            <div className='col-md-12 PrDetSliderBox UniqueSliderBox' ref={sliderRef}>
                                <Slider ref={slickRef} {...settings}>
                                    {GalleryImagesWithNames1.map((img, index) => (
                                        <div key={index} className='AbSliderItem' onClick={() => setOpen(true)}>
                                            <div className='ImageBox position-relative ImageWithTextBox'>
                                                <Image
                                                    src={`/${img.src}`}
                                                    width={698}
                                                    height={510}
                                                    layout="responsive"
                                                    alt="Takmeel"
                                                />
                                                <div className='ImageTlBox'>{img?.title}</div>
                                            </div>
                                        </div>
                                    ))}
                                </Slider>

                                <Lightbox
                                    open={open}
                                    close={() => setOpen(false)}
                                    plugins={[Video, Thumbnails, Zoom]}
                                    slides={
                                        GalleryImagesWithNames1.map((img) => ({
                                            src: `/${img.src}`,
                                        }))
                                    }
                                />
                            </div>
                        </>
                    )}

                    {GalleryImagesWithNames?.length > 0 && (
                        <>
                            {interiorTitle2 && <h3 className='SbT1 col-md-12'>{interiorTitle2}</h3>}
                            <div className='col-md-12 PrDetSliderBox UniqueSliderBox' ref={sliderRef}>
                                <Slider ref={slickRef} {...settings}>
                                    {GalleryImagesWithNames.map((img, index) => (
                                        <div key={index} className='AbSliderItem' onClick={() => setOpen2(true)}>
                                            <div className='ImageBox position-relative ImageWithTextBox'>
                                                <Image
                                                    src={`/${img.src}`}
                                                    width={698}
                                                    height={510}
                                                    layout="responsive"
                                                    alt="Takmeel"
                                                />
                                                <div className='ImageTlBox'>{img?.title}</div>
                                            </div>
                                        </div>
                                    ))}
                                </Slider>

                                <Lightbox
                                    open={open2}
                                    close={() => setOpen2(false)}
                                    plugins={[Video, Thumbnails, Zoom]}
                                    slides={
                                        GalleryImagesWithNames.map((img) => ({
                                            src: `/${img.src}`,
                                        }))
                                    }
                                />
                            </div>
                        </>
                    )}


                </div>

            </div>

        </div>
    );
}
