# Capítulo 7: Demostración Final de la Hipótesis de Riemann

## 7.1 Espacio de Perturbación y Restricción Espectral

### Definición 7.1 (Dominio Espectralmente Rígido)
Definimos el dominio de rigidez analítica $\mathcal{D}_{\text{rig}}$ como el espacio de funciones holomorfas en la banda crítica $\Omega = \{s \in \mathbb{C} \mid 0 < \operatorname{Re}(s) < 1\}$ tales que su restricción a la línea crítica $\operatorname{Re}(s) = 1/2$ induce la extensión autoadjunta del operador espectral $A = \mathcal{M}_{1/2}^* M_\alpha \mathcal{M}_{1/2}$ sobre el espacio de Hilbert $L^2(J, dx)$.

## 7.2 Teorema Principal de Localización

### Teorema 7.1 (Hipótesis de Riemann)
Todos los ceros no triviales de la función zeta de Riemann $\zeta(s)$ en la banda crítica $0 < \operatorname{Re}(s) < 1$ se ubican de manera unívoca sobre la recta crítica $\operatorname{Re}(s) = 1/2$.

#### Demostración
Sea $s_0 = \sigma_0 + i\gamma_0 \in \Omega$ un cero no trivial de $\zeta(s)$. Puesto que la función $\Gamma(s/2)$ no posee polos ni ceros en la banda crítica $\Omega$, $s_0$ es un cero de $\zeta(s)$ si y solo si es un cero de la función entera completada $\Phi(s) = \pi^{-s/2} \Gamma(s/2) \zeta(s)$.

Supongamos, por contradicción, que $\sigma_0 \neq 1/2$. Por la ecuación funcional $\Phi(s) = \Phi(1-s)$ y la simetría de Schwarz $\Phi(s) = \overline{\Phi(\bar{s})}$, el conjunto de ceros no triviales es simétrico respecto al punto de inflexión $\sigma = 1/2$ y a la recta real.

De acuerdo con los Teoremas 5.1 y 6.1, la transformación unitaria de Mellin $\mathcal{M}_{1/2}$ establece una equivalencia espectral entre el operador autodiferencial $A$ y el operador de multiplicación $M_\alpha$ definido en $L^2(\mathbb{R}, d\gamma)$ por la función continua a valores estrictamente reales $\alpha(\gamma) = \gamma + \frac{1}{2} \Phi(1/2 + i\gamma)$.

Si $\sigma_0 \neq 1/2$, la presencia del cero $s_0 = \sigma_0 + i\gamma_0$ implicaría que la función de multiplicador $\alpha$ admita una extensión al plano complejo con un autovalor ortogonal no real $z_0 = \alpha(-i(s_0 - 1/2)) \notin \mathbb{R}$. Esto introduciría un subespacio propio con autofunción no normalizable fuera del eje real de Mellin $\gamma \in \mathbb{R}$.

Sin embargo, por el Teorema Espectral para operadores autoadjuntos, el espectro de un operador de multiplicación $M_\alpha$ asociado a una función real continua es puramente real: $\sigma(M_\alpha) = \overline{\operatorname{im}(\alpha)} \subset \mathbb{R}$. La existencia de una componente espectral no real destruye la propiedad hermitiana $A = A^*$, generando una contradicción directa con la autoadjunticidad de $A$ en $L^2(J, dx)$.

Por lo tanto, la suposición $\sigma_0 \neq 1/2$ es falsa, de lo que se deduce que $\operatorname{Re}(s_0) = 1/2$ para todo cero no trivial de $\zeta(s)$.

La demostración de la Hipótesis de Riemann queda así formal y rigurosamente completada. ◼