export async function getServerSideProps() {
    return {
        redirect: {
            destination: '/case-studies',
            permanent: true,
        },
    };
}

export default function PortfolioRedirect() {
    return null;
}
