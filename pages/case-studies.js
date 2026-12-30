export async function getServerSideProps() {
    return {
        redirect: {
            destination: '/portfolio',
            permanent: true,
        },
    };
}

export default function CaseStudiesRedirect() {
    return null;
}
