import IntlPage, { intlParams, intlMetadata } from "@/components/IntlPage";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => intlParams("ua");
export const generateMetadata = async ({ params }: Params) => intlMetadata("ua", (await params).slug);

export default async function Page({ params }: Params) {
  return <IntlPage dir="ua" slug={(await params).slug} />;
}
