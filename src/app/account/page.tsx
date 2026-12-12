import ComingSoon from "@/components/ComingSoon";

export const metadata = {
  title: "Account Coming Soon | DZANE",
  description: "Customer accounts are coming soon to DZANE.",
};

export default function AccountPage() {
  return (
    <ComingSoon
      heading="Account coming soon"
      description="Sign-in is coming soon. In the meantime, message us on WhatsApp for orders, payments, or help."
      waMessage="Hi DZANE! I have a question about an order/payment."
      ctaLabel="Message Us on WhatsApp"
    />
  );
}
