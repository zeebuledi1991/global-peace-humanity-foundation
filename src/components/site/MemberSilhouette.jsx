import { Image } from "@/components/ui/image";

// Exact placeholder artwork supplied by the foundation — a gold-to-brown bust
// icon on the same light grey (#E8E8E8) as the photo frame. Never redrawn or
// recoloured: the supplied files are used as they are.
const MALE_ICON =
  "https://base44.app/api/apps/6b05c6dfcc821afc5baa03e2/files/mp/public/6b05c6dfcc821afc5baa03e2/507b34aa192e590ec7edfa2175e4e243_male-icon.png";
const FEMALE_ICON =
  "https://base44.app/api/apps/6b05c6dfcc821afc5baa03e2/files/mp/public/6b05c6dfcc821afc5baa03e2/9ff8e6e8ea9aef74dd00e2538836fd3f_female-icon.png";

// Shown only when a member has no photo of their own, inside the very same
// portrait frame a real photo uses.
export default function MemberSilhouette({ gender = "male" }) {
  return (
    <Image
      src={gender === "female" ? FEMALE_ICON : MALE_ICON}
      alt="Photo not provided"
      fittingType="fit"
      className="h-full w-full bg-[#E8E8E8]"
    />
  );
}