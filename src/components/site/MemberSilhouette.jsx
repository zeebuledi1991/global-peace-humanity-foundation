import { Image } from "@/components/ui/image";

// Exact placeholder artwork supplied by the foundation — a gold-to-brown bust
// icon on the same light grey (#E8E8E8) as the photo frame. Never redrawn or
// recoloured: the supplied files are used as they are.
const MALE_ICON =
  "https://base44.app/api/apps/6b05c6dfcc821afc5baa03e2/files/mp/public/6b05c6dfcc821afc5baa03e2/92193d61c751611305952e6258d898a2_male-icon.png";
const FEMALE_ICON =
  "https://base44.app/api/apps/6b05c6dfcc821afc5baa03e2/files/mp/public/6b05c6dfcc821afc5baa03e2/de3ea22302489f79f95b964134658ab1_female-icon.png";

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