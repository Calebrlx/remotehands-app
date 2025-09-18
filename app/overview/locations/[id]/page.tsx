import Login from "@/app/login/page";
import ClientSideLocation from "@/components/ClientSideLocations";
import { Button } from "@/components/ui/button";
import { Database } from "@/types/supabase";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";

export const dynamic = "force-dynamic";

export default async function LocationPage({ params }: { params: { id: string } }) {
  const supabase = createServerComponentClient<Database>({ cookies });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <Login />;
  }

  // fetch the location
  const { data: location } = await supabase
    .from("locations")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single();

  if (!location) {
    redirect("/overview/locations");
  }

  // fetch service requests for this location
  const { data: serviceRequests } = await supabase
    .from("service_requests")
    .select("*")
    .eq("location_id", location.id);

  return (
    <div id="location-container" className="w-full h-full p-4">
      <div className="flex flex-row gap-4 mb-6">
        <Link href="/overview/locations" className="text-xs w-fit">
          <Button variant="outline" className="text-xs" size="sm">
            <FaArrowLeft className="mr-2" />
            Go Back
          </Button>
        </Link>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold">{location.name}</h1>
          <p className="text-sm text-gray-600">{location.address}</p>
        </div>
      </div>

      <ClientSideLocation
        userId={user.id}
        serverLocations={location}
        serverServiceRequests={serviceRequests ?? []}
      />
    </div>
  );
}
