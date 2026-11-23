# Capítulo 5: Operador Espectral Acoplado de Riemann-Mellin y Autoadjunticidad

## 5.1 Definición del Operador Perturbado
En el espacio de Hilbert $L^2(J, dx)$ sobre el intervalo $J = (0, \infty)$, consideramos el operador de dilataciones minimal $D_0$ y el operador integral de Poisson-Mellin $K_0$ definidos ambos sobre el dominio denso común $\mathcal{D}_0 = C_c^\infty(J)$.

### Definición 5.1 (Operador Espectral Acoplado)
Se define el operador espectral acoplado de Riemann-Mellin $A_0: \mathcal{D}_0 \subset L^2(J, dx) \to L^2(J, dx)$ mediante la combinación lineal de operadores:
$$A_0 \varphi := (D_0 + K_0) \varphi, \quad \varphi \in C_c^\infty(J).$$

## 5.2 Autoadjunticidad del Operador Acoplado

### Teorema 5.1 (Caracterización Autoadjunta del Operador $A$)
La clausura $A = \overline{A_0}$ es un operador autoadjunto en $L^2(J, dx)$ unitariamente equivalente al operador de multiplicación por la función real $\alpha(\gamma) = \gamma + \frac{1}{2} \Phi\left(\frac{1}{2} + i\gamma\right)$ en $L^2(\mathbb{R}, d\gamma)$.

#### Demostración
Sea $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ el isomorfismo unitario de Mellin ponderado. Por el Teorema 3.1 y el Teorema 4.1, para todo $\varphi \in C_c^\infty(J)$ se tiene:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = (\mathcal{M}_{1/2} D_0 \varphi)(\gamma) + (\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \left( \gamma + \frac{1}{2} \Phi\left(\frac{1}{2} + i\gamma\right) \right) (\mathcal{M}_{1/2} \varphi)(\gamma).$$

Definimos la función de multiplicador $\alpha: \mathbb{R} \to \mathbb{C}$ dada por $\alpha(\gamma) = \gamma + \frac{1}{2} \Phi\left(\frac{1}{2} + i\gamma\right)$. Evaluamos la simetría de $\Phi(s)$ bajo la ecuación funcional de la función zeta de Riemann completada:
$$\Phi(s) = \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s) = \Phi(1-s).$$
Para $s = \frac{1}{2} + i\gamma$, con $\gamma \in \mathbb{R}$, el argumento simétrico es $1-s = \frac{1}{2} - i\gamma = \bar{s}$. Utilizando la propiedad de simetría de Schwarz para funciones analíticas que adoptan valores reales sobre la recta real, tenemos:
$$\Phi\left(\frac{1}{2} - i\gamma\right) = \Phi(\bar{s}) = \overline{\Phi(s)} = \overline{\Phi\left(\frac{1}{2} + i\gamma\right)}.$$
Por consiguiente, la ecuación funcional implica que:
$$\Phi\left(\frac{1}{2} + i\gamma\right) = \overline{\Phi\left(\frac{1}{2} + i\gamma\right)}, \quad \forall \gamma \in \mathbb{R},$$
lo que demuestra que $\Phi\left(\frac{1}{2} + i\gamma\right) \in \mathbb{R}$ para todo $\gamma \in \mathbb{R}$.

Así, $\alpha(\gamma)$ es una función continua a valores estrictamente reales en $\mathbb{R}$. El operador de multiplicación $M_\alpha f(\gamma) = \alpha(\gamma) f(\gamma)$ sobre el dominio denso $\mathcal{D}(M_\alpha) = \{ f \in L^2(\mathbb{R}) \mid \alpha f \in L^2(\mathbb{R}) \}$ es autoadjunto en $L^2(\mathbb{R}, d\gamma)$.

Dado que $A_0 = \mathcal{M}_{1/2}^* M_\alpha \mathcal{M}_{1/2} \vert_{C_c^\infty(J)}$ y $C_c^\infty(J)$ es un núcleo para el operador de multiplicación trasladado por la transformación unitaria $\mathcal{M}_{1/2}$, la clausura $A = \overline{A_0} = \mathcal{M}_{1/2}^* M_\alpha \mathcal{M}_{1/2}$ es un operador autoadjunto con dominio $\mathcal{D}(A) = \mathcal{M}_{1/2}^* \mathcal{D}(M_\alpha)$. Esto completa la demostración. ◼