import { constructMetadata } from "@/lib/site-config";
import ContactForm from "../../components/contact/ContactForm";

export const metadata = constructMetadata({
  title: "Contact Sandesh Dawkhar | Full-Stack & AI Engineer",
  description:
    "Contact Sandesh Dawkhar about full-stack engineering, AI systems, developer tools, or automation work.",
  pathname: "/contact",
});

export default function ContactPage() {
  return <ContactForm />;
}
