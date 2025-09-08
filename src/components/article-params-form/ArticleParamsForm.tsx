import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { useState, useRef, useEffect } from 'react';
import { clsx } from 'clsx';
import styles from './ArticleParamsForm.module.scss';
import { Select } from 'src/ui/select';
import {
	OptionType,
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	ArticleStateType,
} from 'src/constants/articleProps';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

export const ArticleParamsForm = ({
	formState,
	setFormState,
	applyChanges,
	resetForm,
}: {
	formState: ArticleStateType;
	setFormState: React.Dispatch<React.SetStateAction<ArticleStateType>>;
	applyChanges: () => void;
	resetForm: () => void;
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);

	const handleClick = () => {
		setIsOpen(!isOpen);
	};

	useEffect(() => {
		const handleOverlayClick = (event: MouseEvent) => {
			const { target } = event;
			if (
				target instanceof Node &&
				rootRef.current &&
				!rootRef.current.contains(target)
			) {
				if (isOpen) {
					setIsOpen(false);
				}
			}
		};

		document.addEventListener('click', handleOverlayClick);

		return () => {
			document.removeEventListener('click', handleOverlayClick);
		};
	}, [isOpen]);

	const handleFontChange = (selected: OptionType) => {
		setFormState({
			...formState,
			fontFamilyOption: selected,
		});
	};

	const handleFontColorChange = (selected: OptionType) => {
		setFormState({
			...formState,
			fontColor: selected,
		});
	};

	const handleBackgroundColorChange = (selected: OptionType) => {
		setFormState({
			...formState,
			backgroundColor: selected,
		});
	};

	const handleСontentWidthArrChange = (selected: OptionType) => {
		setFormState({
			...formState,
			contentWidth: selected,
		});
	};

	const handlefontSizeOptionsChange = (selected: OptionType) => {
		setFormState({
			...formState,
			fontSizeOption: selected,
		});
	};

	const handleFormClick = (e: React.MouseEvent) => {
		e.stopPropagation();
	};

	const asideMenuStyle = clsx({
		[styles.container]: true,
		[styles.container_open]: isOpen,
	});

	return (
		<div ref={rootRef}>
			<ArrowButton isOpen={isOpen} onClick={handleClick} />
			<aside className={asideMenuStyle}>
				{isOpen && (
					<form
						className={styles.form}
						onSubmit={(e) => {
							e.preventDefault();
							applyChanges();
						}}
						onClick={handleFormClick}>
						<div style={{ marginBottom: '50px' }}>
							<Text weight={800} size={31} uppercase>
								<h1>Задайте параметры</h1>
							</Text>
						</div>
						<Select
							title='Шрифт'
							options={fontFamilyOptions}
							selected={formState.fontFamilyOption}
							onChange={handleFontChange}
						/>
						<RadioGroup
							name='font-size'
							title='Размер шрифта'
							options={fontSizeOptions}
							selected={formState.fontSizeOption}
							onChange={handlefontSizeOptionsChange}
						/>
						<Select
							title='Цвет шрифта'
							options={fontColors}
							selected={formState.fontColor}
							onChange={handleFontColorChange}
						/>
						<Separator />
						<div style={{ marginTop: '50px' }}>
							<Select
								title='Цвет фона'
								options={backgroundColors}
								selected={formState.backgroundColor}
								onChange={handleBackgroundColorChange}
							/>
						</div>
						<Select
							title='Ширина контента'
							options={contentWidthArr}
							selected={formState.contentWidth}
							onChange={handleСontentWidthArrChange}
						/>
						<div className={styles.bottomContainer}>
							{/*Просьба дать ссылку на учебный материал по onReset и onSubmit, вообще ничего найти не могу - нет понимания никакого, что необходимо поменять*/}
							<Button
								title='Сбросить'
								htmlType='reset'
								type='clear'
								onClick={resetForm}
							/>
							<Button
								title='Применить'
								htmlType='submit'
								type='apply'
								onClick={applyChanges}
							/>
						</div>
					</form>
				)}
			</aside>
		</div>
	);
};
