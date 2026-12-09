export const usesTech = (projectTech: string[], item: string) =>
  projectTech.some((tech) => tech === item || (item === '.NET' && tech.includes('.NET')))
