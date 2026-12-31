import IntlPage, { intlParams, intlMetadata } from "@/components/IntlPage";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => intlParams("ar");
export const generateMetadata = async ({ params }: Params) => intlMetadata("ar", (await params).slug);

export default async function Page({ params }: Params) {
  return <IntlPage dir="ar" slug={(await params).slug} />;
}
