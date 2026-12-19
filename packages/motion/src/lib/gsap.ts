"use client"

import { useGSAP } from "@gsap/react"
import { DURATION, KESTREL_CURVE } from "@workspace/design-tokens/motion"
import gsap from "gsap"
import { CustomEase } from "gsap/CustomEase"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

// The only place plugins and the ease are registered. Import GSAP from here.
gsap.registerPlugin(useGSAP, CustomEase, ScrollTrigger, SplitText)
CustomEase.create("kestrel", KESTREL_CURVE)
gsap.defaults({ ease: "kestrel", duration: DURATION.enter })

export { gsap, ScrollTrigger, SplitText, useGSAP }
