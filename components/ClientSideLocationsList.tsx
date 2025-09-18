"use client";
import { Button } from "@/components/ui/button";
import { Database } from "@/types/supabase";
import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import LocationsTable from "../LocationsTable";

export const revalidate = 0;

type LocationRow = Database["public"]["Tables"]["locations"]["Row"];

type ClientSideLocationsListProps = {
  serverLocations: LocationRow[] | [];
};

export default function ClientSideLocationsList({
  serverLocations,
}: ClientSideLocationsListProps) {
  const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL as string,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string
  );

  const [locations, setLocations] = useState<LocationRow[]>(serverLocations);

  useEffect(() => {
    const channel = supabase
      .channel("realtime-locations")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "locations" },
        (payload: any) => {
          if (payload.eventType === "INSERT") {
            setLocations((prev) => [...prev, payload.new]);
          }
          if (payload.eventType === "UPDATE") {
            setLocations((prev) =>
              prev.map((loc) => (loc.id === payload.new.id ? payload.new : loc))
            );
          }
          if (payload.eventType === "DELETE") {
            setLocations((prev) =>
              prev.filter((loc) => loc.id !== payload.old.id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase]);

  return (
    <div id="locations-container" className="w-full">
      {locations && locations.length > 0 && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-row gap-4 w-full justify-between items-center">
            <h1 className="text-xl font-bold">Your Locations</h1>
            <Link href="/overview/locations/add" className="w-fit">
              <Button size="sm">Add Location</Button>
            </Link>
          </div>
          <LocationsTable locations={locations} />
        </div>
      )}
      {locations && locations.length === 0 && (
        <div className="flex flex-col gap-4 items-center text-center py-12">
          <FaMapMarkerAlt size={64} className="text-gray-500" />
          <h1 className="text-2xl font-semibold">
            No locations yet.
          </h1>
          <p className="text-gray-600">
            Add your first location to start requesting services.
          </p>
          <div>
            <Link href="/overview/locations/add">
              <Button size="lg">Add Location</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}



// "use client";
// import { Button } from "@/components/ui/button";
// import { Database } from "@/types/supabase";
// import { modelRowWithSamples } from "@/types/utils";
// import { createClient } from "@supabase/supabase-js";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { FaImages } from "react-icons/fa";
// import ModelsTable from "../ModelsTable";

// const packsIsEnabled = process.env.NEXT_PUBLIC_TUNE_TYPE === "packs";

// export const revalidate = 0;

// type ClientSideModelsListProps = {
//   serverModels: modelRowWithSamples[] | [];
// };

// export default function ClientSideModelsList({
//   serverModels,
// }: ClientSideModelsListProps) {
//   const supabase = createClient<Database>(
//     process.env.NEXT_PUBLIC_SUPABASE_URL as string,
//     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string
//   );
//   const [models, setModels] = useState<modelRowWithSamples[]>(serverModels);

//   useEffect(() => {
//     const channel = supabase
//       .channel("realtime-models")
//       .on(
//         "postgres_changes",
//         { event: "*", schema: "public", table: "models" },
//         async (payload: any) => {
//           const samples = await supabase
//             .from("samples")
//             .select("*")
//             .eq("modelId", payload.new.id);

//           const newModel: modelRowWithSamples = {
//             ...payload.new,
//             samples: samples.data,
//           };

//           const dedupedModels = models.filter(
//             (model) => model.id !== payload.old?.id
//           );

//           setModels([...dedupedModels, newModel]);
//         }
//       )
//       .subscribe();

//     return () => {
//       supabase.removeChannel(channel);
//     };
//   }, [supabase, models, setModels]);

//   return (
//     <div id="train-model-container" className="w-full">
//       {models && models.length > 0 && (
//         <div className="flex flex-col gap-4">
//           <div className="flex flex-row gap-4 w-full justify-between items-center text-center">
//             <h1>Your models</h1>
//             <Link href={packsIsEnabled ? "/overview/packs" : "/overview/models/train/raw-tune"} className="w-fit">
//               <Button size={"sm"}>
//                 Train model
//               </Button>
//             </Link>
//           </div>
//           <ModelsTable models={models} />
//         </div>
//       )}
//       {models && models.length === 0 && (
//         <div className="flex flex-col gap-4 items-center">
//           <FaImages size={64} className="text-gray-500" />
//           <h1 className="text-2xl">
//             Get started by training your first model.
//           </h1>
//           <div>
//             <Link href={packsIsEnabled ? "/overview/packs" : "/overview/models/train/raw-tune"}>
//               <Button size={"lg"}>Train model</Button>
//             </Link>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
