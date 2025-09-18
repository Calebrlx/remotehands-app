import ClientSideLocations from "@/components/ClientSideLocations";
import { Database } from "@/types/supabase";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

export default async function OverviewPage() {
  const supabase = createServerComponentClient<Database>({ cookies });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <div>Please log in to see your locations.</div>;
  }

  // Fetch this user's locations
  const { data: locations } = await supabase
    .from("locations")
    .select("*")
    .eq("user_id", user.id);

  // Fetch this user's service requests
  const { data: serviceRequests } = await supabase
    .from("service_requests")
    .select("*")
    .eq("user_id", user.id);

  return (
    <ClientSideLocations
      userId={user.id}
      serverLocations={locations ?? []}
      serverServiceRequests={serviceRequests ?? []}
    />
  );
}



// import ClientSideModelsList from "@/components/realtime/ClientSideModelsList";
// import { Database } from "@/types/supabase";
// import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
// import { cookies } from "next/headers";

// export const dynamic = "force-dynamic";

// export default async function Index() {
//   const supabase = createServerComponentClient<Database>({ cookies });

//   const {
//     data: { user },
//   } = await supabase.auth.getUser();

//   if (!user) {
//     return <div>User not found</div>;
//   }

//   const { data: models } = await supabase
//     .from("models")
//     .select(
//       `*, samples (
//       *
//     )`
//     )
//     .eq("user_id", user.id);

//   return <ClientSideModelsList serverModels={models ?? []} />;
// }
