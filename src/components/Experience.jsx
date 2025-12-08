import { motion } from 'framer-motion';
import { FiCalendar, FiCode, FiDatabase, FiGitBranch, FiPhone } from 'react-icons/fi';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "Summer Training in Data Structures & Algorithms (DSA) and MongoDB",
      company: "Lovely Professional University, Phagwara",
      duration: "June–July 2024",
      points: [
        "Completed intensive 6-week training with 84+ hours of hands-on problem-solving",
        "Mastered advanced DSA concepts (trees, graphs, DP, backtracking)",
        "Built Sudoku Solver Visualizer with Java Swing/AWT GUI",
        "Gained MongoDB expertise including CRUD, indexing, and Atlas deployment",
        "Solved 50+ algorithmic problems on GeeksforGeeks",
        "Participated in peer code reviews and optimization sessions"
      ],
      technologies: [
        { name: "Java", icon: <FiCode /> },
        { name: "MongoDB", icon: <FiDatabase /> },
        { name: "Git", icon: <FiGitBranch /> },
        { name: "VS Code", icon: <FiCode /> },
        { name: "Java Swing", icon: <FiPhone /> }
      ]
    }
  ];

  return (
    <section id="experience" className="py-16 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Experience
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My professional journey and training experiences
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700 hover:border-purple-500/30 transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-purple-400">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <FiCalendar />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {exp.points.map((point, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start"
                    >
                      <span className="text-purple-400 mr-2 mt-1">▹</span>
                      <span className="text-gray-300">{point}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-3">
                    {exp.technologies.map((tech, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ y: -3 }}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-full text-sm"
                      >
                        <span className="text-purple-400">{tech.icon}</span>
                        <span>{tech.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center text-gray-400"
          >
            <p>More experiences coming soon as I continue my journey!</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;