import './Team.css';
import { teamMembers } from '../../data/bottomSections';

export default function Team() {
	return (
		<section id="team" className="section team">
			<div className="container">
				<h2 className="section-title team__title">Команда</h2>

				<div className="team__grid">
					{teamMembers.map((m) => (
						<article key={m.id} className="team__card">
							<div className="team__photo-wrap">
								<img src={m.photo} alt={`${m.name} — ${m.role}`} className="team__photo" loading="lazy" />
							</div>
							<h3 className="team__name">{m.name}</h3>
							<p className="team__role">{m.role}</p>
						</article>
					))}
				</div>

				<div className="team__actions">
					<a href="#contacts" className="btn btn--outline">ВСЯ КОМАНДА</a>
				</div>
			</div>
		</section>
	);
}
