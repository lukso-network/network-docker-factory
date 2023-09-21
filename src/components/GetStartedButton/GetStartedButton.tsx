import styles from './GetStartedButton.module.scss';

const GetStartedButton: React.FC = () => {
  return (
    <button
      className={styles.getStartedButton}
      onClick={() => {
        const instructions = document.getElementById('instructions');
        if (instructions) {
          instructions.scrollIntoView({ behavior: 'smooth' });
        }
      }}
    >
      Get Started
    </button>
  );
};

export default GetStartedButton;
