import Link from "next/link";
import { Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#2d3748] text-white py-12">
      <div className="container mx-auto px-4">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo + Info */}
          <div>
            <div className="flex items-center mb-4">
              <img
                src="/remote-hands-logo.svg"
                alt="Remote Hands Alaska Logo"
                className="h-10 mr-2 brightness-0 invert"
              />
              <h2 className="text-xl font-bold text-white">
                Remote Hands Alaska
              </h2>
            </div>
            <p className="text-white text-sm">
              Dispatching skilled local technicians across rural Alaska — reliable support when and where it’s needed.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-medium mb-4 text-white">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="https://remotehandsak.com/services">
                  <span className="text-white hover:text-gray-300">
                    All Services
                  </span>
                </Link>
              </li>
              <li>
                <Link href="https://remotehandsak.com/how-it-works">
                  <span className="text-white hover:text-gray-300">
                    How It Works
                  </span>
                </Link>
              </li>
              <li>
                <Link href="https://remotehandsak.com/use-cases">
                  <span className="text-white hover:text-gray-300">Use Cases</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-medium mb-4 text-white">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="https://remotehandsak.com/about">
                  <span className="text-white hover:text-gray-300">About Us</span>
                </Link>
              </li>
              <li>
                <Link href="https://remotehandsak.com/work-with-us">
                  <span className="text-white hover:text-gray-300">Work With Us</span>
                </Link>
              </li>
              <li>
                <Link href="https://remotehandsak.com/partners">
                  <span className="text-white hover:text-gray-300">For Partners</span>
                </Link>
              </li>
              <li>
                <Link href="https://remotehandsak.com/technicians">
                  <span className="text-white hover:text-gray-300">
                    Become a Technician
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider + Social */}
        <div className="border-t border-gray-700 pt-8 text-center text-sm text-white">
          <div className="flex justify-center mb-4">
            <a
              href="https://www.facebook.com/profile.php?id=61573411666753"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="mx-3 text-white hover:text-gray-300"
            >
              <Facebook className="w-6 h-6 transform hover:-translate-y-1 transition-all duration-300" />
            </a>
            <a
              href="https://www.linkedin.com/company/remote-hands-ak"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="mx-3 text-white hover:text-gray-300"
            >
              <Linkedin className="w-6 h-6 transform hover:-translate-y-1 transition-all duration-300" />
            </a>
          </div>
          <p>&copy; {new Date().getFullYear()} Remote Hands LLC. All rights reserved.</p>
        </div>

        {/* Legal Links */}
        <div className="flex justify-center space-x-6 mt-4 text-sm">
          <Link href="https://remotehandsak.com/privacy-policy">
            <span className="text-white hover:underline cursor-pointer">
              Privacy Policy
            </span>
          </Link>
          <Link href="https://remotehandsak.com/terms-of-use">
            <span className="text-white hover:underline cursor-pointer">
              Terms of Use
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}



// import Link from "next/link";
// import { Camera } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="border-t py-12 md:py-16">
//       <div className="container px-4 md:px-6">
//         <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
//           <div className="space-y-4">
//             <Link href="/" className="flex items-center gap-2 font-bold text-xl">
//               <Camera className="h-5 w-5 text-primary" />
//               <span>Headshots AI</span>
//             </Link>
//             <p className="text-sm text-muted-foreground">
//               Professional AI-generated headshots for your online presence.
//             </p>
//           </div>
//           <div className="space-y-4">
//             <h3 className="text-sm font-medium">Product</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
//                   How It Works
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#examples" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
//                   Examples
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
//                   Pricing
//                 </Link>
//               </li>
//             </ul>
//           </div>
//           <div className="space-y-4">
//             <h3 className="text-sm font-medium">Resources</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link 
//                   href="https://github.com/astriaai/headshots-starter" 
//                   className="text-sm text-muted-foreground hover:text-foreground transition-colors"
//                   target="_blank"
//                 >
//                   GitHub
//                 </Link>
//               </li>
//               <li>
//                 <Link 
//                   href="https://docs.astria.ai/docs/api/pack/pack/" 
//                   className="text-sm text-muted-foreground hover:text-foreground transition-colors"
//                   target="_blank"
//                 >
//                   Documentation
//                 </Link>
//               </li>
//               <li>
//                 <Link 
//                   href="https://twitter.com/Astria_AI" 
//                   className="text-sm text-muted-foreground hover:text-foreground transition-colors"
//                   target="_blank"
//                 >
//                   Twitter
//                 </Link>
//               </li>
//             </ul>
//           </div>
//           <div className="space-y-4">
//             <h3 className="text-sm font-medium">Legal</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link 
//                   href="mailto:support@astria.ai" 
//                   className="text-sm text-muted-foreground hover:text-foreground transition-colors"
//                 >
//                   Contact
//                 </Link>
//               </li>
//               <li>
//                 <Link 
//                   href="https://choosealicense.com/licenses/mit/" 
//                   className="text-sm text-muted-foreground hover:text-foreground transition-colors"
//                   target="_blank"
//                 >
//                   License
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>
//         <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
//           <p className="text-sm text-muted-foreground">
//             © {new Date().getFullYear()} Headshots AI. All rights reserved.
//           </p>
//           <div className="flex items-center gap-4">
//             <p className="text-sm text-muted-foreground">
//               Open-source powered by{" "}
//               <Link
//                 href="https://www.astria.ai/"
//                 className="text-primary hover:underline"
//                 target="_blank"
//               >
//                 Astria
//               </Link>
//               ,{" "}
//               <Link
//                 href="https://supabase.com/"
//                 className="text-primary hover:underline"
//                 target="_blank"
//               >
//                 Supabase
//               </Link>
//               , and{" "}
//               {process.env.DEPLOYMENT_PROVIDER === "replit" ? (
//                 <Link
//                   href="https://replit.com/@leap-ai/Headshot-AI-Professional-Headshots-with-Leap-AI"
//                   className="text-primary hover:underline"
//                   target="_blank"
//                 >
//                   Replit
//                 </Link>
//               ) : (
//                 <Link
//                   href="https://vercel.com/"
//                   className="text-primary hover:underline"
//                   target="_blank"
//                 >
//                   Vercel
//                 </Link>
//               )}
//             </p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }
