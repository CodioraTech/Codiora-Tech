import ServiceCardUI from './ui/ServiceCard';
import { servicesData } from '@/lib/services';

/**
 * Backwards-compatible ServiceCard wrapper delegating to the new design system card.
 */
export default function ServiceCard(props) {
    if (props.service) {
        return <ServiceCardUI {...props} />;
    }

    const mapped =
        (props.slug && servicesData[props.slug]) || {
            slug: props.slug || 'software-development',
            title: props.title || 'Service',
            summary: props.description || '',
            capabilities: [],
            iconKey: 'code',
        };

    return <ServiceCardUI service={mapped} variant={props.variant || 'editorial'} featured={props.featured} />;
}
