import IntlPage, { intlParams, intlMetadata } from "@/components/IntlPage";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => intlParams("nl");
export const generateMetadata = async ({ params }: Params) => intlMetadata("nl", (await params).slug);

export default async function Page({ params }: Params) {
  return <IntlPage dir="nl" slug={(await params).slug} />;
}
