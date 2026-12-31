import IntlPage, { intlParams, intlMetadata } from "@/components/IntlPage";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => intlParams("pt-br");
export const generateMetadata = async ({ params }: Params) => intlMetadata("pt-br", (await params).slug);

export default async function Page({ params }: Params) {
  return <IntlPage dir="pt-br" slug={(await params).slug} />;
}
