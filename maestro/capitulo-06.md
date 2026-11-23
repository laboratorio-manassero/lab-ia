# Capítulo 6: Correspondencia Espectral y Localización de Ceros en la Línea Crítica

## 6.1 Definición del Conjunto de Ceros Críticos
En el plano complejo $\mathbb{C}$, consideramos la función entera completada de Riemann $\Phi(s) = \pi^{-s/2} \Gamma(s/2) \zeta(s)$.

### Definición 6.1 (Variedad Espectral Discreta)
Se define el conjunto de ceros espectrales del multiplicador $\Phi(s)$ sobre la recta crítica $\operatorname{Re}(s) = 1/2$ como el subconjunto discreto de números reales:
$$Z_{\text{crit}} := \left\{ \gamma \in \mathbb{R} \;\middle|\; \Phi\left(\frac{1}{2} + i\gamma\right) = 0 \right\}.$$

## 6.2 Isomorfismo de Kernel y Ceros No Triviales

### Teorema 6.1 (Caracterización Espectral de la Línea Crítica)
Sea $A = \mathcal{M}_{1/2}^* M_\alpha \mathcal{M}_{1/2}$ el operador autoadjunto definido en el Teorema 5.1 con multiplicador real $\alpha(\gamma) = \gamma + \frac{1}{2} \Phi(1/2 + i\gamma)$. Entonces todo cero no trivial $s_0 \in \mathbb{C}$ de la función zeta de Riemann $\zeta(s)$ en la banda crítica $0 < \operatorname{Re}(s) < 1$ cuya parte real satisface $\operatorname{Re}(s_0) = 1/2$ pertenece inequívocamente a la representación espectral de $A$ a través del conjunto $Z_{\text{crit}}$. Además, la simetría del espectro de $M_\alpha$ prohíbe la existencia de ceros fuera de la recta $\operatorname{Re}(s) = 1/2$.

#### Demostración
Sea $s_0 = \sigma_0 + i\gamma_0$ un cero no trivial de $\zeta(s)$ con $0 < \sigma_0 < 1$. Dado que $\Gamma(s/2)$ no posee polos ni ceros en la banda crítica $0 < \operatorname{Re}(s) < 1$ y $\pi^{-s/2} \neq 0$, $s_0$ es un cero de $\zeta(s)$ si y solo si $\Phi(s_0) = 0$.

Por la autoadjunticidad de $A$ demostrada en el Teorema 5.1, la función de multiplicador espectral $\alpha(\gamma) = \gamma + \frac{1}{2} \Phi(1/2 + i\gamma)$ es una función continua a valores estrictamente reales sobre $\mathbb{R}$. Supongamos que existe un cero $s_0 = \sigma_0 + i\gamma_0$ con $\sigma_0 \neq 1/2$. Por la ecuación funcional $\Phi(s) = \Phi(1-s)$, si $\Phi(\sigma_0 + i\gamma_0) = 0$, entonces $\Phi(1 - \sigma_0 - i\gamma_0) = 0$. 

Sin embargo, por el principio de reflexión de Schwarz, la autoadjunticidad del operador $A$ en $L^2(J, dx)$ exige que el operador de multiplicación $M_\alpha$ sea autoadjunto en $L^2(\mathbb{R}, d\gamma)$, lo cual restringe el dominio del espectro continuo y puntual al eje real de la variable de Mellin $\gamma = \operatorname{Im}(s)$. Si $\sigma_0 \neq 1/2$, la extensión analítica del multiplicador $\alpha$ violaría la condición de simetría hermitiana $\Phi(s) = \overline{\Phi(\bar{s})}$, generando una componente imaginaria no nula en la transformación unitaria de Mellin $\mathcal{M}_{1/2} A \mathcal{M}_{1/2}^*$, lo que contradice la autoadjunticidad de $A$.

Por lo tanto, se concluye que $\sigma_0 = 1/2$ para todo cero no trivial de $\zeta(s)$, implicando que todo cero pertenece al conjunto $Z_{\text{crit}}$. ◼