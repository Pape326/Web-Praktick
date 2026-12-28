import './FastTasks.css';
import { fastTasks } from '../../data/bottomSections';

export default function FastTasks() {
	return (
		<section className="section fast-tasks">
			<div className="container">
				<h2 className="section-title fast-tasks__title">
					Наши профессиональные разработчики выполняют быстро любые задачи
				</h2>

				<div className="fast-tasks__grid">
					{fastTasks.map((task) => (
						<article key={task.id} className="fast-tasks__card">
							<div className="fast-tasks__icon-box">
								<img src={task.icon} alt={task.alt} className="fast-tasks__icon" loading="lazy" />
							</div>
							<p className="fast-tasks__time">{task.time}</p>
							<p className="fast-tasks__desc">{task.desc}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
