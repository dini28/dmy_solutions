import { useState, useEffect, useRef } from 'react';
import { Brain, Server, Shield, ChevronDown, ChevronUp, ArrowRight, Activity, Terminal, Zap, Cpu, Target, Clock, Database, Lock } from 'lucide-react';
import './css/Projects.css';

interface BlueprintNode {
    id: string;
    label: string;
    description: string;
    tech: string;
}

interface Project {
    id: string;
    title: string;
    subtitle: string;
    category: 'ai' | 'scale' | 'cloud';
    categoryLabel: string;
    description: string;
    stats: { label: string; value: string; icon: React.ComponentType<any> }[];
    tags: string[];
    blueprint: BlueprintNode[];
}

const Projects = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeFilter, setActiveFilter] = useState<'all' | 'ai' | 'scale' | 'cloud'>('all');
    const [expandedProject, setExpandedProject] = useState<string | null>(null);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const projectsData: Project[] = [
        {
            id: 'proj-neuroflow',
            title: 'NeuroFlow Engine',
            subtitle: 'Autonomous Customer Operations Agentic Cluster',
            category: 'ai',
            categoryLabel: 'AI & Neural Logic',
            description: 'Architected and deployed a multi-agent RAG workflow executing autonomous request triaging, semantic search indexing, and secure CRM synchronization without human intervention.',
            stats: [
                { label: 'Throughput', value: '3.4x faster', icon: Zap },
                { label: 'Cloud Spend', value: '-82% reduced', icon: Cpu },
                { label: 'Accuracy', value: '99.2% rate', icon: Target }
            ],
            tags: ['Next.js 15', 'LangGraph', 'Pinecone DB', 'FastAPI'],
            blueprint: [
                { id: 'n1', label: 'User Ingestion', description: 'Semantic input sanitization & prompt guards', tech: 'Next.js Router' },
                { id: 'n2', label: 'Orchestrator Agent', description: 'Intent analysis & workflow routing decision', tech: 'LangGraph Engine' },
                { id: 'n3', label: 'RAG Context Retrieval', description: 'Sparse/dense vector similarity lookup', tech: 'Pinecone / OpenAI' },
                { id: 'n4', label: 'CRM Sync Pipeline', description: 'Secure transaction settlement', tech: 'FastAPI / PostgreSQL' }
            ]
        },
        {
            id: 'proj-apex',
            title: 'Apex State Ledger',
            subtitle: 'Distributed High-Throughput Fintech State Store',
            category: 'scale',
            categoryLabel: 'High-Scale Web Systems',
            description: 'Designed a globally-synchronized SQLite clustering tier supporting sub-5ms read speeds and transactional atomicity across multi-region Edge workers.',
            stats: [
                { label: 'Global Latency', value: '4.2ms avg', icon: Clock },
                { label: 'Uptime SLA', value: '99.999%', icon: Shield },
                { label: 'Concurrency', value: '50k req/sec', icon: Activity }
            ],
            tags: ['React 19', 'Cloudflare Workers', 'Distributed SQLite', 'gRPC'],
            blueprint: [
                { id: 'n1', label: 'Edge CDN', description: 'Geo-routing & TLS termination', tech: 'Cloudflare Edge' },
                { id: 'n2', label: 'Query Cache', description: 'InMemory state storage & read caching', tech: 'Workers KV' },
                { id: 'n3', label: 'Write Conciliator', description: 'Consensus sync & transaction commit', tech: 'D1 Cluster / SQLite' },
                { id: 'n4', label: 'UI Synchronization', description: 'Optimistic UI state rendering', tech: 'React 19 Hooks' }
            ]
        },
        {
            id: 'proj-sentinel',
            title: 'Sentinel Event Pipeline',
            subtitle: 'SOC2-Compliant Real-time Security Auditor',
            category: 'cloud',
            categoryLabel: 'Cloud DevOps & Security',
            description: 'Developed an event auditing pipeline ingesting millions of telemetry items per second, running real-time compliance filters, and compiling SOC2-ready ledger trails.',
            stats: [
                { label: 'Telemetry Stream', value: '10M+ ev/sec', icon: Database },
                { label: 'SOC2 Readiness', value: 'Auditor Approved', icon: Lock },
                { label: 'Deployment Time', value: '4 mins', icon: Clock }
            ],
            tags: ['Terraform', 'AWS Lambda', 'Rust Lambda', 'Grafana'],
            blueprint: [
                { id: 'n1', label: 'Telemetry Ingress', description: 'High-scale TLS pipeline intake', tech: 'API Gateway / Kinesis' },
                { id: 'n2', label: 'Audit Filtering', description: 'Pattern matching & anomaly triggers', tech: 'Rust AWS Lambda' },
                { id: 'n3', label: 'Immutable Logs', description: 'Encrypted object storage locking', tech: 'AWS S3 WORM' },
                { id: 'n4', label: 'Observability Node', description: 'Latency trackers & telemetry visualizer', tech: 'Grafana Dashboard' }
            ]
        }
    ];

    const filteredProjects = activeFilter === 'all' 
        ? projectsData 
        : projectsData.filter(p => p.category === activeFilter);

    const toggleBlueprint = (id: string) => {
        setExpandedProject(expandedProject === id ? null : id);
    };

    return (
        <section
            id="projects"
            className={`projects-section ${isVisible ? 'visible' : ''}`}
            ref={sectionRef}
            aria-labelledby="projects-heading"
        >
            <div className="projects-grid-overlay" aria-hidden="true"></div>

            <div className="projects-container">
                {/* Header */}
                <div className="projects-header">
                    <span className="mono-label" aria-label="Section label: Architecture Case Studies">
                        // CORE_BLUEPRINTS
                    </span>
                    <h2 id="projects-heading">
                        Recent <span className="text-gradient">Architectures</span>
                    </h2>
                    <p className="projects-description">
                        Explore our engineering case studies highlighting advanced AI pipelines, high-throughput database networks, and compliant cloud infrastructures.
                    </p>

                    {/* Filter Tabs */}
                    <div className="projects-filters">
                        <button
                            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                            onClick={() => setActiveFilter('all')}
                        >
                            All Systems
                        </button>
                        <button
                            className={`filter-btn ${activeFilter === 'ai' ? 'active' : ''}`}
                            onClick={() => setActiveFilter('ai')}
                        >
                            <Brain size={14} /> AI Agents
                        </button>
                        <button
                            className={`filter-btn ${activeFilter === 'scale' ? 'active' : ''}`}
                            onClick={() => setActiveFilter('scale')}
                        >
                            <Server size={14} /> High-Scale
                        </button>
                        <button
                            className={`filter-btn ${activeFilter === 'cloud' ? 'active' : ''}`}
                            onClick={() => setActiveFilter('cloud')}
                        >
                            <Shield size={14} /> Cloud & Sec
                        </button>
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="projects-cards-grid">
                    {filteredProjects.map((project, index) => {
                        const isExpanded = expandedProject === project.id;
                        return (
                            <article
                                key={project.id}
                                className={`project-card ${isExpanded ? 'expanded' : ''}`}
                                style={{ animationDelay: `${index * 0.15}s` }}
                            >
                                <div className="project-card-glow" aria-hidden="true"></div>

                                <div className="project-card-header">
                                    <div className="project-meta-row">
                                        <span className="project-category-badge">
                                            {project.categoryLabel}
                                        </span>
                                        <span className="project-id-tag">// {project.id.toUpperCase()}</span>
                                    </div>
                                    <h3>{project.title}</h3>
                                    <p className="project-subtitle">{project.subtitle}</p>
                                </div>

                                <div className="project-card-body">
                                    <p className="project-desc">{project.description}</p>

                                    {/* Stats grid */}
                                    <div className="project-stats-grid">
                                        {project.stats.map((stat, idx) => {
                                            const StatIcon = stat.icon;
                                            return (
                                                <div key={idx} className="project-stat-item">
                                                    <span className="stat-icon-wrapper">
                                                        <StatIcon size={16} className="stat-icon" aria-hidden="true" />
                                                    </span>
                                                    <div className="stat-info">
                                                        <span className="stat-value">{stat.value}</span>
                                                        <span className="stat-label">{stat.label}</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Tech Tags */}
                                    <div className="project-tags">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="project-tag">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="project-card-footer">
                                    <button
                                        className={`blueprint-toggle-btn ${isExpanded ? 'active' : ''}`}
                                        onClick={() => toggleBlueprint(project.id)}
                                        aria-expanded={isExpanded}
                                        aria-controls={`blueprint-details-${project.id}`}
                                    >
                                        <Terminal size={14} />
                                        <span>{isExpanded ? 'Close Architecture Blueprint' : 'Inspect Architecture Blueprint'}</span>
                                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                    </button>
                                </div>

                                {/* Expandable Blueprint Details */}
                                <div
                                    id={`blueprint-details-${project.id}`}
                                    className={`blueprint-container ${isExpanded ? 'open' : ''}`}
                                >
                                    <div className="blueprint-header-trail">
                                        <Activity size={14} className="pulse-icon" />
                                        <span>System Node Flow Map</span>
                                    </div>

                                    <div className="blueprint-flow">
                                        {project.blueprint.map((node, nIdx) => (
                                            <div key={node.id} className="blueprint-node-item">
                                                <div className="node-box">
                                                    <div className="node-header">
                                                        <span className="node-id">Node {nIdx + 1}: {node.tech}</span>
                                                        <span className="node-dot"></span>
                                                    </div>
                                                    <h4 className="node-title">{node.label}</h4>
                                                    <p className="node-desc">{node.description}</p>
                                                </div>
                                                {nIdx < project.blueprint.length - 1 && (
                                                    <div className="flow-connector-line">
                                                        <ArrowRight size={16} className="connector-arrow" />
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Projects;
