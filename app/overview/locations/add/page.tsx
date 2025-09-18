import AddLocationZone from "@/components/AddLocationZone";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { Database } from "@/types/supabase";

export const dynamic = "force-dynamic";

export default async function AddLocationPage() {
  const supabase = createServerComponentClient<Database>({ cookies });
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <div>Please log in to add a location.</div>;
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        id="add-location-container"
        className="flex flex-1 flex-col gap-2 px-2"
      >
        <Link href="/overview/locations" className="text-sm w-fit">
          <Button variant="outline">
            <FaArrowLeft className="mr-2" />
            Go Back
          </Button>
        </Link>
        <Card>
          <CardHeader>
            <CardTitle>Add a Location</CardTitle>
            <CardDescription>
              Enter a name and address to register a new service location.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <AddLocationZone userId={user.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



// import AddLocationZone from "@/components/AddLocationZone";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import Link from "next/link";
// import { FaArrowLeft } from "react-icons/fa";

// const packsIsEnabled = process.env.NEXT_PUBLIC_TUNE_TYPE === "packs";

// export default async function Index({ params }: { params: { pack : string } }) {
  
//   return (
//     <div className="w-full max-w-2xl mx-auto">
//       <div
//         id="train-model-container"
//         className="flex flex-1 flex-col gap-2 px-2"
//       >
//         <Link href={packsIsEnabled ? "/overview/packs" : "/overview"} className="text-sm w-fit">
//           <Button variant={"outline"}>
//             <FaArrowLeft className="mr-2" />
//             Go Back
//           </Button>
//         </Link>
//         <Card>
//           <CardHeader>
//             <CardTitle>Add a Location</CardTitle>
//             <CardDescription>
//               Choose a name, type, and upload some photos to get started.
//             </CardDescription>
//           </CardHeader>
//           <CardContent className="grid gap-6">
//             <AddLocationZone packSlug={params.pack} />
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }
