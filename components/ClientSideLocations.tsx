"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Database } from "@/types/supabase";

type Location = Database["public"]["Tables"]["locations"]["Row"];
type ServiceRequest = Database["public"]["Tables"]["service_requests"]["Row"];

export default function ClientSideLocations({
  userId,
  serverLocations,
  serverServiceRequests,
}: {
  userId: string;
  serverLocations: Location[];
  serverServiceRequests: ServiceRequest[];
}) {
  const [locations, setLocations] = useState(serverLocations);
  const [serviceRequests, setServiceRequests] = useState(serverServiceRequests);

  async function requestService(locationId: string) {
    const res = await fetch("/api/request-service", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, location_id: locationId }),
    });

    if (res.ok) {
      const newRequest: ServiceRequest = await res.json();
      setServiceRequests((prev) => [...prev, newRequest]);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Your Locations</h1>

      {locations.length === 0 && (
        <p className="text-sm text-gray-500">You don’t have any saved locations yet.</p>
      )}

      <ul className="divide-y">
        {locations.map((loc) => (
          <li key={loc.id} className="py-4 flex items-center justify-between">
            <div>
              <p className="font-semibold">{loc.name}</p>
              <p className="text-sm text-gray-600">{loc.address}</p>
            </div>
            <Button size="sm" onClick={() => requestService(loc.id)}>
              Request Service
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}


// "use client";

// import { Icons } from "@/components/icons";
// import { Database } from "@/types/supabase";
// import { imageRow, modelRow, sampleRow } from "@/types/utils";
// import { createClient } from "@supabase/supabase-js";
// import { useEffect, useState } from "react";
// import { AspectRatio } from "../ui/aspect-ratio";
// import { Badge } from "../ui/badge";

// export const revalidate = 0;

// type ClientSideModelProps = {
//   serverModel: modelRow;
//   serverImages: imageRow[];
//   samples: sampleRow[];
// };

// export default function ClientSideModel({
//   serverModel,
//   serverImages,
//   samples,
// }: ClientSideModelProps) {
//   const supabase = createClient<Database>(
//     process.env.NEXT_PUBLIC_SUPABASE_URL as string,
//     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string
//   );
//   const [model, setModel] = useState<modelRow>(serverModel);

//   useEffect(() => {
//     const channel = supabase
//       .channel("realtime-model")
//       .on(
//         "postgres_changes",
//         { event: "UPDATE", schema: "public", table: "models" },
//         (payload: { new: modelRow }) => {
//           setModel(payload.new);
//         }
//       )
//       .subscribe();

//     return () => {
//       supabase.removeChannel(channel);
//     };
//   }, [supabase, model, setModel]);

//   return (
//     <div id="train-model-container" className="w-full h-full">
//       <div className="flex flex-col w-full mt-4 gap-8">
//         <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
//           {samples && (
//             <div className="flex w-full lg:w-1/2 flex-col gap-2">
//               <h2 className="text-xl">Training Data</h2>
//               <div className="flex flex-row gap-4 flex-wrap">
//                 {samples.map((sample) => (
//                   <img
//                     key={sample.id}
//                     src={sample.uri}
//                     className="rounded-md w-60 h-60 object-cover"
//                   />
//                 ))}
//               </div>
//             </div>
//           )}
//           <div className="flex flex-col w-full lg:w-1/2 rounded-md">
//             {model.status === "finished" && (
//               <div className="flex flex-1 flex-col gap-2">
//                 <h1 className="text-xl">Results</h1>
//                 <div className="flex flex-row flex-wrap gap-4">
//                   {serverImages?.map((image) => (
//                     <div key={image.id}>
//                       <img
//                         src={image.uri}
//                         className="rounded-md w-60 object-cover"
//                       />
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
