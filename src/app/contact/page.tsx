import { constructMetadata } from "@/lib/site-config";
import ContactForm from "../../components/contact/ContactForm";

export const metadata = constructMetadata({
  title: "Contact Sandesh Dawkhar | Software Engineer & Full-Stack Developer",
  description:
    "Want to collaborate or hire a full-stack engineer? Email Sandesh or schedule a chat. Fast response for freelance and full-time roles.",
  pathname: "/contact",
});

export default function ContactPage() {
  return <ContactForm />;
}
