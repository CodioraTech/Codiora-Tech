export async function getServerSideProps({ params }) {
    const slug = typeof params?.slug === 'string' ? params.slug : '';
    return {
        redirect: {
            destination: slug ? `/case-studies/${encodeURIComponent(slug)}` : '/case-studies',
            permanent: true,
        },
    };
}

export default function PortfolioDetailRedirect() {
    return null;
}
