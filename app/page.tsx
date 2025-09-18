import { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import Link from "next/link"

export const dynamic = "force-dynamic"

export default async function Page() {
  const supabase = createServerComponentClient({ cookies })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // If user is logged in → straight to dashboard
  if (user) {
    return redirect("/overview")
  }

  // If not logged in → show simple landing with login link
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md text-center">
        <img
          src="/remote-hands-logo.svg"
          alt="Remote Hands Alaska Logo"
          className="mx-auto mb-6 h-16"
        />
        <h1 className="text-2xl font-bold mb-4 text-gray-900">
          Remote Hands Alaska
        </h1>
        <p className="text-gray-600 mb-6">
          Dispatching skilled local technicians across rural Alaska.  
          Please log in to access your dashboard.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/login"
            className="px-6 py-3 bg-[#2d3748] text-white rounded-lg hover:bg-[#1a202c] transition"
          >
            Log In
          </Link>
          <Link
            href="https://remotehandsak.com"
            className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition"
          >
            Back to Site
          </Link>
        </div>
      </div>
    </div>
  )
}





// import { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
// import { cookies } from "next/headers"
// import { redirect } from "next/navigation"
// import HeroSection from "@/components/homepage/HeroSection"
// import BrandsSection from "@/components/homepage/BrandsSection"
// import ProcessSection from "@/components/homepage/ProcessSection"
// import FeaturesSection from "@/components/homepage/FeaturesSection"
// import ExamplesSection from "@/components/homepage/ExamplesSection"
// import TestimonialsSection from "@/components/homepage/TestimonialsSection"
// import PricingSection from "@/components/homepage/PricingSection"
// import FAQSection from "@/components/homepage/FAQSection"
// import CTASection from "@/components/homepage/CTASection"

// export const dynamic = "force-dynamic"

// export default async function Index() {
//   const supabase = createServerComponentClient({ cookies })

//   const {
//     data: { user },
//   } = await supabase.auth.getUser()

//   if (user) {
//     return redirect("/overview")
//   }

//   return (
//     <div className="flex min-h-screen flex-col">
//       <div className="flex-1">
//         <HeroSection />
//         <BrandsSection />
//         <ProcessSection />
//         <FeaturesSection />
//         <ExamplesSection />
//         <TestimonialsSection />
//         <PricingSection />
//         <FAQSection />
//         <CTASection />
//       </div>
//     </div>
//   )
// }
