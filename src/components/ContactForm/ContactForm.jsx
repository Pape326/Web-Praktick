import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { submitContactForm, updateField } from '../../store/formSlice';
import './ContactForm.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({ mode = 'footer' }) {
	const dispatch = useDispatch();
	const { fields, status, error, activeSource } = useSelector((s) => s.form);
	const [localError, setLocalError] = useState('');

	const isLoading = status === 'loading';
	const showMsg = activeSource === mode || status === 'succeeded';
	const prefix = mode === 'modal' ? 'modal' : 'footer';

	const onChange = (e) => {
		const { name, type, value, checked } = e.target;
		if (localError) setLocalError('');
		dispatch(updateField({ name, value: type === 'checkbox' ? checked : value }));
	};

	// Проверка полей перед отправкой на сервер
	const onSubmit = (e) => {
		e.preventDefault();
		if (isLoading) return;
		if (!fields.name.trim()) return setLocalError('Пожалуйста, укажите ваше имя.');
		if (!fields.phone.trim()) return setLocalError('Пожалуйста, укажите телефон.');
		if (!EMAIL_RE.test(fields.email.trim())) return setLocalError('Укажите корректный e-mail.');
		if (!fields.consent) return setLocalError('Дайте согласие на обработку персональных данных.');
		setLocalError('');
		dispatch(submitContactForm({ fields, source: mode }));
	};

	return (
		<form className={`cform cform--${mode}`} onSubmit={onSubmit} noValidate>
			<label className="sr-only" htmlFor={`${prefix}-name`}>Ваше имя</label>
			<input
				id={`${prefix}-name`}
				name="name"
				type="text"
				className="cform__input"
				placeholder="Ваше имя"
				autoComplete="name"
				required
				disabled={isLoading}
				value={fields.name}
				onChange={onChange}
			/>

			<label className="sr-only" htmlFor={`${prefix}-phone`}>Телефон</label>
			<input
				id={`${prefix}-phone`}
				name="phone"
				type="tel"
				className="cform__input"
				placeholder="Телефон"
				autoComplete="tel"
				required
				disabled={isLoading}
				value={fields.phone}
				onChange={onChange}
			/>

			<label className="sr-only" htmlFor={`${prefix}-email`}>E-mail</label>
			<input
				id={`${prefix}-email`}
				name="email"
				type="email"
				className="cform__input"
				placeholder="E-mail"
				autoComplete="email"
				required
				disabled={isLoading}
				value={fields.email}
				onChange={onChange}
			/>

			<label className="sr-only" htmlFor={`${prefix}-comment`}>Ваш комментарий</label>
			<textarea
				id={`${prefix}-comment`}
				name="comment"
				rows={3}
				className="cform__input cform__textarea"
				placeholder="Ваш комментарий"
				disabled={isLoading}
				value={fields.comment}
				onChange={onChange}
			/>

			<label className="cform__consent" htmlFor={`${prefix}-consent`}>
				<input
					id={`${prefix}-consent`}
					name="consent"
					type="checkbox"
					required
					disabled={isLoading}
					checked={fields.consent}
					onChange={onChange}
				/>
				<span>Отправляя заявку, я даю согласие на обработку своих персональных данных</span>
			</label>

			{localError && <div className="cform__msg cform__msg--err" role="alert">{localError}</div>}
			{showMsg && status === 'failed' && error && (
				<div className="cform__msg cform__msg--err" role="alert">{error}</div>
			)}
			{showMsg && status === 'succeeded' && (
				<div className="cform__msg cform__msg--ok" role="status">
					Спасибо! Заявка успешно отправлена. Мы скоро свяжемся с вами.
				</div>
			)}

			<button
				type="submit"
				className="btn btn--accent cform__submit"
				disabled={isLoading}
				aria-busy={isLoading}
			>
				{isLoading ? (
					<>
						<span className="cform__spinner" aria-hidden="true" />
						Отправка...
					</>
				) : (
					'СВЯЖИТЕСЬ С НАМИ'
				)}
			</button>
		</form>
	);
}
