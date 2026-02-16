import { constructMetadata } from "@/lib/site-config";
import ContactForm from "../../components/contact/ContactForm";

export const metadata = constructMetadata({
  title: "Contact",
  description: "Open to internships, engineering roles, and project collaborations.",
});

export default function ContactPage() {
  return <ContactForm />;
}
